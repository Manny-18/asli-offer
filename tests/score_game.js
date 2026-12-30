// Scores test messages with the exact RULES/GREEN from the MVP page.
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const grab = name => { const s = html.indexOf(`const ${name} = [`); const e = html.indexOf('];', s); return html.slice(s, e + 2); };
eval(grab('RULES').replace('const RULES', 'var RULES')); eval(grab('GREEN').replace('const GREEN', 'var GREEN'));
function scan(text, sender = '') {
  const all = text + "\n" + sender; const hits = [], greens = [];
  for (const r of RULES) { const m = [...all.matchAll(r.re)]; if (m.length) hits.push(r.id + '+' + r.w + ':' + [...new Set(m.map(x => x[0].trim()))].slice(0, 2).join('|')); }
  let s = 0; for (const r of RULES) if ([...all.matchAll(r.re)].length) s += r.w;
  for (const g of GREEN) if ([...all.matchAll(g.re)].length) { s += g.w; greens.push(g.w); }
  s = Math.max(0, Math.min(100, s)); if (hits.some(h => h.startsWith("fee+") || h.startsWith("secret+"))) s = Math.max(s, 55);
  const lvl = s >= 55 ? 'HIGH' : s >= 25 ? 'CAREFUL' : 'LOW';
  return { s, lvl, hits, greens };
}
const T = JSON.parse(fs.readFileSync(__dirname + '/game_cases.json', 'utf8'));
let ok = 0;
for (const t of T) {
  const r = scan(t.text, t.sender || '');
  const good = t.scam ? r.lvl !== 'LOW' : r.lvl === 'LOW';
  ok += good;
  console.log(`${good ? 'ok  ' : 'FAIL'} ${t.scam ? 'scam' : 'real'} ${String(r.s).padStart(3)} ${r.lvl.padEnd(7)} ${t.id}  ${r.hits.join(' ; ')}`);
}
console.log(`${ok}/${T.length} as expected`);
