import {cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, renameSync, rmSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {englishFields, ensure, hash, loadData, read, root, writeJSON} from './data.mjs';
import {localeView, namespaces} from './i18n.mjs';
import {withContentLock} from './content-lock.mjs';
import {developmentOnly} from './maintenance.mjs';

function readMap(dir, name, optional = false) {
  const path = resolve(dir, name + '.json');
  if (optional && !existsSync(path)) return {};
  ensure(lstatSync(path).isFile(), 'Expected a regular file: ' + name);
  const object = read(path);
  ensure(object && typeof object === 'object' && !Array.isArray(object), 'Expected a keyed object: ' + name);
  return object;
}

export function importLocale(locale, folder, {dir = root, apply = false} = {}) {
  if (apply) developmentOnly(dir);
  return withContentLock(dir, () => {
    const data = loadData(dir);
    ensure(locale !== 'en' && data.registry.some(l => l.id === locale), 'Choose a registered translation locale');
    const source = englishFields(data);
    const target = resolve(dir, 'content/locales', locale);
    const backup = resolve(dir, '.work', 'locale-rollback-' + locale);
    if (existsSync(backup) && !existsSync(target)) renameSync(backup, target);
    if (existsSync(backup) && existsSync(target)) rmSync(backup, {recursive:true});
    const scratch = mkdtempSync(resolve(dir, '.work/locale-stage-'));
    const stage = resolve(scratch, 'content/locales', locale);
    const updates = [];
    let moved = false;
    try {
      mkdirSync(dirname(stage), {recursive:true});
      if (existsSync(target)) cpSync(target, stage, {recursive:true});
      else mkdirSync(stage);
      const receipts = readMap(folder, 'sources');
      const mergedReceipts = readMap(stage, 'sources', true);
      const provided = new Set();
      for (const ns of namespaces) {
        const incoming = readMap(folder, ns, true);
        if (!Object.keys(incoming).length) continue;
        const merged = readMap(stage, ns, true);
        for (const [field, value] of Object.entries(incoming)) {
          const key = ns + '.' + field;
          const receipt = receipts[key];
          ensure(Object.hasOwn(source, key), 'Unknown English field: ' + key);
          ensure(typeof value === 'string' && value.trim(), 'Missing translated text: ' + key);
          ensure(receipt?.hash === hash(source[key]), 'English source has changed: ' + key);
          ensure(typeof receipt.review === 'string' && receipt.review.trim(), 'Missing review description: ' + key);
          if (value === source[key]) {
            const reason = typeof receipt.invariant === 'string' ? receipt.invariant : receipt.invariant === true && receipt.reason;
            ensure(typeof reason === 'string' && reason.trim(), 'An invariant needs a specific reason: ' + key);
          }
          if (merged[field] !== value || JSON.stringify(mergedReceipts[key]) !== JSON.stringify(receipt)) updates.push(key);
          merged[field] = value;
          mergedReceipts[key] = receipt;
          provided.add(key);
        }
        writeJSON(resolve(stage, ns + '.json'), merged);
      }
      ensure(provided.size, 'The package has no translation fields');
      ensure(Object.keys(receipts).every(key => provided.has(key) || JSON.stringify(receipts[key]) === JSON.stringify(mergedReceipts[key])),
        'Receipt has no matching translation field');
      writeJSON(resolve(stage, 'sources.json'), mergedReceipts);
      const result = localeView({...data, dir:scratch}, locale, source);
      ensure([...provided].every(key => !result.fallback.has(key)), 'Invalid translation or placeholders: ' + result.stale.join(', '));
      const prior = localeView(data, locale, source);
      ensure(result.stale.every(key => prior.stale.includes(key)) && result.removed.every(key => prior.removed.includes(key)), 'New stale or obsolete fields');
      if (apply && updates.length) {
        if (existsSync(target)) { renameSync(target, backup); moved = true; }
        try { renameSync(stage, target); }
        catch (error) { if (moved) renameSync(backup, target); throw error; }
        if (moved) rmSync(backup, {recursive:true});
      }
      return {locale, provided:provided.size, updated:updates.length, remaining:result.fallback.size, applied:apply && updates.length > 0};
    } finally { rmSync(scratch, {recursive:true, force:true}); }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [locale, folder, flag] = process.argv.slice(2);
  ensure(locale && folder && (!flag || flag === '--apply'), 'Usage: npm run i18n:import -- LOCALE DIRECTORY [--apply]');
  console.log(JSON.stringify(importLocale(locale, resolve(folder), {apply:flag === '--apply'}), null, 2));
}
