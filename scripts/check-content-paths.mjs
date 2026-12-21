import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';

const allowed = [
  /^content\/profile\.json$/,
  /^content\/locales\/[a-zA-Z0-9-]+\/(?:ui|profile|project|sources)\.json$/,
  /^content\/cv\/(?:manifest\.json|files\/[A-Za-z0-9_.-]+\.pdf)$/,
  /^content\/projects\/(?:overrides\.json|manual\/[a-z0-9-]+\.json|media\/[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp))$/,
  /^generated\/github-repositories\.json$/,
  /^docs\/maintenance\/(?:CONTENT_STATUS\.json|updates\/[A-Za-z0-9_-]+\.json)$/,
  /^docs\/project\/(?:PROGRESS\.json|TASKS\.md|RESUME\.md|TEST_REPORT\.md|LOCALE_STATUS\.json)$/,
  /^CHANGELOG\.md$/
];

export function contentPolicy(paths) {
  return paths.filter(path => path.split('/').some(part => !part || part === '.' || part === '..') ||
    /[\u0000-\u001f\u007f]/u.test(path) || !allowed.some(rule => rule.test(path)));
}

export function changedContent(base, head, cwd = process.cwd()) {
  for (const ref of [base, head]) {
    if (!/^[0-9a-f]{40}$/.test(ref)) throw Error('Supply two exact Git commit SHAs');
  }
  const raw = execFileSync('git', ['diff', '--raw', '--no-abbrev', '-z', '--no-renames', base + '...' + head, '--'],
    {cwd, encoding:'utf8', maxBuffer:16 * 1024 * 1024});
  const fields = raw.split('\0');
  fields.pop();
  if (fields.length % 2 !== 0) throw Error('Invalid Git change list');
  const changes = [];
  for (let i = 0; i < fields.length; i += 2) {
    const match = /^:(\d{6}) (\d{6}) [0-9a-f]{40} [0-9a-f]{40} ([ADMT])$/.exec(fields[i]);
    if (!match) throw Error('Unrecognized Git change header');
    const [, before, after, status] = match;
    const path = fields[i + 1];
    const ordinary = [before, after].every(mode => mode === '000000' || mode === '100644');
    changes.push({path, status, allowed:ordinary && contentPolicy([path]).length === 0});
  }
  return changes;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const changes = changedContent(process.argv[2], process.argv[3]);
  const unexpected = changes.filter(change => !change.allowed);
  console.log(JSON.stringify({changed:changes.length, unexpected}, null, 2));
  if (unexpected.length) process.exitCode = 1;
}
