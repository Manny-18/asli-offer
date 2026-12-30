// Scores test messages with the page's own scoring code (the block between SCORING-START and SCORING-END).
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const block = html.slice(html.indexOf('/*SCORING-START*/'), html.indexOf('/*SCORING-END*/'));
if (!block) throw new Error('scoring block not found');
const scan = new Function(block + '\nreturn scan;')();
const T = JSON.parse(fs.readFileSync(process.argv[3] || (__dirname + '/cases.json'), 'utf8'));
let ok = 0;
for (const t of T) {
  const r = scan(t.text, t.sender || '');
  const lvl = r.score >= 55 ? 'HIGH' : r.score >= 25 ? 'CAREFUL' : 'LOW';
  const good = t.scam ? lvl !== 'LOW' : lvl === 'LOW';
  ok += good;
  const hits = r.hits.map(h => h.id + '+' + h.w + ':' + h.found.slice(0, 2).join('|')).join(' ; ');
  const greens = r.greens.map(g => g.w + ':' + g.name.slice(0, 30)).join(' ; ');
  console.log(`${good ? 'ok  ' : 'FAIL'} ${t.scam ? 'scam' : 'real'} ${String(r.score).padStart(3)} ${lvl.padEnd(7)} ${t.id}  ${hits}${greens ? '  [' + greens + ']' : ''}`);
}
console.log(`${ok}/${T.length} as expected`);
