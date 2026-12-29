// Lists every report in reports/ so the site can show it. Runs automatically on GitHub.
import {readdirSync, readFileSync, writeFileSync} from 'node:fs';
const dir = new URL('./reports/', import.meta.url), out = [], seen = new Set();
for (const file of readdirSync(dir).filter(f => f.endsWith('.json') && f !== 'index.json').sort()) {
  let r;
  try { r = JSON.parse(readFileSync(new URL(encodeURIComponent(file), dir), 'utf8')); if (!r.title || !r.steps?.length) throw 0; }
  catch { console.log(`::warning::Skipped ${file}: not a report saved with "Save for website"`); continue; }
  const slug = file.slice(0, -5).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug || seen.has(slug)) { console.log(`::warning::Skipped ${file}: rename it, its name clashes`); continue; }
  seen.add(slug);
  const c = r.cvss ?? [], main = c.find(x => /^3/.test(x.version) && !x.estimate) ?? c.find(x => /^4/.test(x.version) && !x.estimate) ?? c[0];
  out.push({slug, file, id: r.id, title: r.title, date: r.date, summary: r.summary, affected: r.affected, score: main?.score ?? null});
}
writeFileSync(new URL('index.json', dir), JSON.stringify(out, null, 1));
console.log(`${out.length} reports listed`);
