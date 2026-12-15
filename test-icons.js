const assert=require('assert'),fs=require('fs'),path=require('path');
const I=require('./site/icons.js');assert(Object.keys(I.ICONS).length>=20);
for(const n of ['robot','idBadge','wallet','wand','download','share','checkCircle','alert','flame','trophy','calendarCheck','shield','refresh','sparkles','arrow'])assert(I.ICONS[n],n);
const src=['index.html','icons.js','sw.js'].map(f=>fs.readFileSync(path.join(__dirname,'site',f),'utf8')).join('\n');
assert(!/[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/u.test(src),'emoji left');
assert(src.includes('agent-cards-pwa-v7')&&src.includes('./icons.js')&&src.includes('AgentIcons.hydrate'));
const used=[...src.matchAll(/data-icon="([a-zA-Z]+)"/g)].map(m=>m[1]);
for(const n of used)assert(I.ICONS[n],'unregistered '+n);
console.log(`Agent Cards icon tests passed (${Object.keys(I.ICONS).length} icons)`);
