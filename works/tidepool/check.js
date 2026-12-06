// Runs the pool headless and prints a census twice a day, so a run can check that a change
// (like a new species) doesn't wreck the balance.
// Usage: node check.js [days=10] [seed=1]
const fs = require('fs'), path = require('path'), vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const grab = id => {
  const m = html.match(new RegExp(`<script id="${id}">([\\s\\S]*?)</script>`));
  if (!m) throw new Error('missing <script id="' + id + '">');
  return m[1];
};
const days = Number(process.argv[2] || 10), seed = Number(process.argv[3] || 1);

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const sandbox = vm.createContext({ Math, console });
vm.runInContext(grab('engine') + '\n' + grab('species') + '\n;this.__out = { World, SPECIES, DAY, DT };', sandbox);
const { World, SPECIES, DAY, DT } = sandbox.__out;

const w = new World(mulberry32(seed));
const ids = SPECIES.map(s => s.id);
const lo = {}, hi = {};
ids.forEach(id => { lo[id] = Infinity; hi[id] = 0; });
console.log('day  time      ' + ids.map(i => i.padStart(13)).join(''));

const started = Date.now();
let nextPrint = Math.ceil(w.t / (DAY / 2)) * (DAY / 2);
while (w.t < days * DAY) {
  w.step(DT);
  if (w.t >= DAY * 2) ids.forEach(id => { lo[id] = Math.min(lo[id], w.counts[id]); hi[id] = Math.max(hi[id], w.counts[id]); });
  if (w.t >= nextPrint) {
    nextPrint += DAY / 2;
    console.log(String(w.day).padStart(3) + '  ' + w.timeOfDay.padEnd(9) + ' ' + ids.map(id => String(w.counts[id]).padStart(13)).join(''));
  }
}

console.log('\nrange after day 2: ' + ids.map(id => `${id} ${lo[id]}-${hi[id]}`).join(', '));
const notable = w.events.filter(e => !/dawns:/.test(e.text));
console.log(`chronicle (${notable.length} notable events):`);
notable.slice(-15).forEach(e => console.log(`  day ${e.day}, ${e.when}: ${e.text}`));
console.log(`\nsimulated ${days} days in ${((Date.now() - started) / 1000).toFixed(1)}s`);
