const puppeteer=require('/home/hatch/workspace/demo-video/node_modules/puppeteer');
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'site'),types={'.html':'text/html','.js':'text/javascript','.png':'image/png','.webmanifest':'application/json'};
const server=http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)});
(async()=>{await new Promise(r=>server.listen(0,r));const port=server.address().port;const browser=await puppeteer.launch({args:['--no-sandbox']});const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
// Block external CDN/RPC: logic check uses invalid-address path + direct drawCard render
await page.setRequestInterception(true);page.on('request',r=>{const u=r.url();if(u.startsWith('http://127.0.0.1'))r.continue();else r.abort();});
await page.setViewport({width:1280,height:900});await page.goto(`http://127.0.0.1:${port}/`,{waitUntil:'domcontentloaded'});await new Promise(r=>setTimeout(r,500));
await page.type('#addr','not-an-address');await page.click('#btnMake');await new Promise(r=>setTimeout(r,300));
let m=await page.evaluate(()=>{drawCard({name:'bangees.ai',address:'0x1D299177871e716dE80D58887A560bcb80260424',streak:18,best:18,total:18,rank:1,agents:3,shout:'Day 18, still here.',checkedIn:true});document.getElementById('previewCard').hidden=false;
return{svgs:document.querySelectorAll('svg.ic').length,text:document.body.innerText,overflow:document.documentElement.scrollWidth-innerWidth,msg:document.getElementById('msg').innerText,canvas:document.getElementById('preview').toDataURL().length};});
assert(m.svgs>=11,'svg '+m.svgs);assert(m.msg.includes('wallet address'),'msg '+m.msg);assert(m.canvas>20000,'canvas bytes '+m.canvas);
assert(!/[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/u.test(m.text),'emoji DOM');assert(m.overflow<=1,'overflow '+m.overflow);
await new Promise(r=>setTimeout(r,800));await page.screenshot({path:path.join(__dirname,'test-screenshot-desktop.png'),fullPage:true});
await page.setViewport({width:360,height:740});await new Promise(r=>setTimeout(r,300));m=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth}));assert(m.overflow<=1,'mobile overflow '+m.overflow);
await page.screenshot({path:path.join(__dirname,'test-screenshot-mobile.png'),fullPage:true});
const real=errors.filter(e=>!/ethers/i.test(e));assert(!real.length,real.join('; '));await browser.close();server.close();console.log('Agent Cards browser tests passed (zero-emoji DOM, card render, validation, responsive)');
})().catch(e=>{console.error(e);server.close();process.exit(1)});
