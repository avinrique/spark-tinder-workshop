// Assemble deck: shell.html + slides/*.html (sorted by filename) -> index.html
// Options: --only 10,11  (only slide files whose name starts with these prefixes)   --out preview-x.html
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const only = arg('--only')?.split(','), out = arg('--out') || 'index.html';
const shell = fs.readFileSync(path.join(dir, 'shell.html'), 'utf8');
const files = fs.readdirSync(path.join(dir, 'slides')).filter(f => f.endsWith('.html')).filter(f => !only || only.some(p => f.startsWith(p))).sort();
const body = files.map(f => `\n<!-- ===== ${f} ===== -->\n` + fs.readFileSync(path.join(dir, 'slides', f), 'utf8')).join('\n');
fs.writeFileSync(path.join(dir, out), shell.replace('<!--SLIDES-->', () => body));
const n = (body.match(/<section[^>]*class="slide/g) || []).length;
console.log(`built ${out}: ${files.length} files, ${n} slides`);
