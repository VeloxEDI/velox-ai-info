import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

//Validate shared database Markdown and update optional canonical profile hashes without connecting to a database.
const source = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../DBConKB');
const headers = new Map();
const documents = new Map();
const canonical = value => value.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
const hash = value => createHash('sha256').update(canonical(value), 'utf8').digest('hex');

function inspect(directory) {
  for (const entry of fs.readdirSync(directory, {withFileTypes: true})) {
    const filename = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Symlink is not allowed: ${filename}`);
    if (entry.isDirectory()) { inspect(filename); continue; }
    if (entry.name === '_category_.json') { JSON.parse(fs.readFileSync(filename, 'utf8')); continue; }
    if (path.extname(filename) !== '.md') throw new Error(`Unexpected knowledge file: ${filename}`);
    const bytes = fs.readFileSync(filename);
    const text = canonical(bytes.toString('utf8'));
    const front = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/)?.[1];
    if (bytes.length > 128 * 1024 || !front) throw new Error(`Invalid Markdown front matter: ${filename}`);
    const fields = new Map();
    for (const line of front.split('\n')) {
      if (!line.trim()) continue;
      const colon = line.indexOf(':');
      if (colon < 1) throw new Error(`Expected scalar YAML field: ${filename}`);
      const key = line.slice(0, colon).trim();
      if (fields.has(key)) throw new Error(`Duplicate header ${key}: ${filename}`);
      fields.set(key, line.slice(colon + 1).trim());
    }
    if (fields.get('classification') !== 'public' || fields.get('knowledge_format') !== '1') {
      throw new Error(`Invalid public database knowledge: ${filename}`);
    }
    const relative = path.relative(source, filename).split(path.sep).join('/');
    headers.set(relative, fields);
    documents.set(relative, text);
  }
}

inspect(source);
const profiles = headers.get('index.md')?.get('profiles')?.split(',') ?? [];
if (profiles.length < 1 || profiles.length > 16 || new Set(profiles).size !== profiles.length) {
  throw new Error('Invalid or duplicate catalogue profiles.');
}
for (const managed of ['_Config', '_Data']) {
  if (!profiles.includes(managed)) throw new Error(`Missing Velox-managed profile: ${managed}`);
}
for (const [filename, text] of documents) {
  const prose = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '');
  for (const match of prose.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const href = match[1];
    if (/^(?:https?:|mailto:|#)/i.test(href)) continue;
    const local = decodeURIComponent(href.split('#')[0]);
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(filename), local));
    if (target.startsWith('../') || !headers.has(target)) throw new Error(`Missing or out-of-scope Markdown link: ${filename} -> ${href}`);
  }
}
const expected = new Map();
for (const id of profiles) {
  const profile = headers.get(`${id}/profile.md`);
  const columns = profile?.get('required_columns')?.split(',').map(value => value.trim()) ?? [];
  if ((!/^[a-z0-9-]{1,64}$/.test(id) && !['_Config', '_Data'].includes(id)) || profile?.get('profile_id') !== id || profile?.get('provider') !== 'mssql' ||
      columns.length < 3 || columns.length > 16 || new Set(columns.map(value => value.toLowerCase())).size !== columns.length ||
      columns.some(column => column.includes('\0') || column.split('.').length !== 3 || column.split('.').some(part => !part || part.length > 128))) {
    throw new Error(`Invalid detection profile: ${id}`);
  }
  expected.set(`profile_sha256_${id}`, hash(documents.get(`${id}/profile.md`)));
}
if (process.argv.includes('--update-hashes')) {
  let index = documents.get('index.md').replace(/^profile_sha256_[^:]+:.*\n/gm, '');
  const values = [...expected].map(([key, value]) => `${key}: ${value}`).join('\n');
  index = index.replace(/^(profiles:.*)$/m, `$1\n${values}`);
  if (Buffer.byteLength(index, 'utf8') > 128 * 1024) throw new Error('Catalogue exceeds 128 KiB.');
  fs.writeFileSync(path.join(source, 'index.md'), index, 'utf8');
} else {
  for (const [key, value] of expected) {
    if (headers.get('index.md').get(key) !== value) {
      throw new Error(`Profile revision mismatch: ${key}. Run with --update-hashes and commit the catalogue with the profile.`);
    }
  }
}
console.log(`Validated ${profiles.length} database profiles and ${headers.size} public Markdown documents.`);
