import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {chmodSync, mkdirSync, mkdtempSync, renameSync, rmSync, symlinkSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {changedContent, contentPolicy} from '../scripts/check-content-paths.mjs';

test('content-only PR policy checks actual Git names, modes, deletions and branch divergence', t => {
  const dir = mkdtempSync(join(tmpdir(), 'portfolio-policy-'));
  t.after(() => rmSync(dir, {recursive:true, force:true}));
  const git = (...args) => execFileSync('git', args, {cwd:dir, encoding:'utf8'}).trim();
  const file = p => join(dir, p);
  const commit = message => {
    git('add', '--all');
    git('commit', '--quiet', '-m', message);
    return git('rev-parse', 'HEAD');
  };
  git('init', '--quiet', '-b', 'base');
  git('config', 'user.name', 'Policy fixture');
  git('config', 'user.email', 'fixture@example.invalid');
  git('config', 'core.filemode', 'true');
  mkdirSync(file('content/projects/manual'), {recursive:true});
  writeFileSync(file('content/profile.json'), '{}');
  writeFileSync(file('content/projects/manual/old.json'), '{}');
  const start = commit('Fixture base');
  git('switch', '--quiet', '-c', 'content/sample');
  writeFileSync(file('content/profile.json'), '{"updated":true}');
  renameSync(file('content/projects/manual/old.json'), file('content/projects/manual/new.json'));
  const good = commit('Candidate content');
  assert.ok(changedContent(start, good, dir).every(row => row.allowed));
  assert.equal(changedContent(start, good, dir).filter(row => row.status === 'D').length, 1);
  chmodSync(file('content/profile.json'), 0o755);
  symlinkSync('new.json', file('content/projects/manual/link.json'));
  writeFileSync(file('style.css'), 'body {}');
  const bad = commit('Candidate with out-of-scope paths and modes');
  git('switch', '--quiet', 'base');
  writeFileSync(file('README.md'), 'Independent base change');
  const advanced = commit('Base advances independently');
  const changes = changedContent(advanced, bad, dir);
  assert.deepEqual(changes.filter(row => !row.allowed).map(row => row.path).sort(),
    ['content/profile.json', 'content/projects/manual/link.json', 'style.css']);
  assert.ok(!changes.some(row => row.path === 'README.md'));
  assert.throws(() => changedContent('HEAD', bad, dir), /exact Git commit/);
  assert.deepEqual(contentPolicy(['content/profile.json\n','content/projects/media/../x.png','studio/viewer.js']),
    ['content/profile.json\n','content/projects/media/../x.png','studio/viewer.js']);
});
