const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = path.resolve(__dirname,'..');
const app = fs.readFileSync(path.join(root,'app.js'),'utf8');
const markup = fs.readFileSync(path.join(root,'index.html'),'utf8');
const assetsText = markup.match(/<script[^>]*id="flowerAssets"[^>]*>([\s\S]*?)<\/script>/)[1];
const context = vm.createContext({document:{getElementById:()=>({textContent:assetsText})}});
vm.runInContext(fs.readFileSync(path.join(root,'arrangement-geometry.js'),'utf8')+fs.readFileSync(path.join(root,'material-colors.js'),'utf8')+fs.readFileSync(path.join(root,'botanical-catalog.js'),'utf8')+fs.readFileSync(path.join(root,'style-collections.js'),'utf8')+app.slice(0,app.indexOf('const images = new Map();'))+'\nglobalThis.collections=STYLE_COLLECTIONS;globalThis.catalog=BOTANICAL_CATALOG;globalThis.legacy=flowerData;',context);
const all=[...context.legacy,...context.catalog,{id:0,name:'Ceramic Vase',kind:'base',h:190,aspect:1}];
const byId=new Map(all.map(f=>[f.id,f]));
assert.equal(byId.size,all.length,'IDs must remain globally unique for saved arrangements');
assert.equal(context.catalog.filter(f=>f.kind==='botanical').length,15);
const hashes=new Set();
for(const f of context.catalog){
 const original=fs.readFileSync(path.join(root,f.src));
 if(f.kind==='botanical'){
  const hash=crypto.createHash('sha256').update(original).digest('hex');
  assert(!hashes.has(hash),'A new botanical must not reuse an image under another label');hashes.add(hash);
 }
 const exportJS=fs.readFileSync(path.join(root,f.exportScript),'utf8');
 const encoded=JSON.parse(exportJS.slice(exportJS.indexOf(' = ')+3).trim().replace(/;$/,''));
 assert.deepEqual(Buffer.from(encoded.split(',')[1],'base64'),original,'Offline export must preserve the original pixels');
 assert(f.aspect>0 && f.h>0);
}
const fingerprints=new Set(),focals=new Set(),scales=new Set();
for(const [id,s] of Object.entries(context.collections)){
 assert(s.libraryIds.length>=15&&s.libraryIds.length<=20);
 assert.equal(new Set(s.libraryIds).size,s.libraryIds.length);
 assert(s.groups.Bases.length>=2);
 assert.equal(Object.keys(s.groups).length,7);
 for(const [group,ids] of Object.entries(s.groups)) for(const fid of ids){
  const f=byId.get(fid);assert(f,`${id}/${group}: unknown asset ${fid}`);
  assert.equal(f.kind,group==='Bases'?'base':group==='Wrapping'?'wrapping':'botanical');
 }
 assert(s.libraryIds.every(fid=>byId.get(fid).kind==='botanical'));
 assert(s.missingSpecies.every(name=>!s.available.includes(name)));
 fingerprints.add(JSON.stringify(s.libraryIds));focals.add(s.groups.Focal[0]);scales.add(s.pose.scale.join(','));
}
assert.equal(fingerprints.size,5);assert.equal(focals.size,5);assert.equal(scales.size,5);
assert.equal(context.collections.ikebana.groupOrder[0],'Branches');
assert.equal(context.collections.ikebana.groups.Wrapping.length,0);
assert(context.collections.korean.groups.Wrapping.length>=3);
// Exercise the actual tutorial builder and scene serializer, rather than copied logic.
const functionText=(start,end)=>app.slice(app.indexOf(start),app.indexOf(end,app.indexOf(start)));
context.flowerById=id=>byId.get(id);
context.images=new Map(all.map(f=>[f.id,{naturalWidth:1,naturalHeight:1}]));context.uid=0;context.items=[];context.bg=0;
context.$=()=>({value:'Collection regression check'});
context.normalizeVaseItem=n=>n;
context.currentStyle=()=>context.collections[context.selectedStyleId];
context.isBaseId=id=>id===0||byId.get(id)?.kind==='base';context.isBotanicalId=id=>byId.get(id)?.kind==='botanical';context.selected=null;
vm.runInContext(functionText('function guidedInsertion()','let stylePickerOrigin ='),context);
vm.runInContext(functionText('function buildTutorials(','function showToast(')+functionText('function sizeOf(','function seed()')+functionText('function snapshot()','function normalizeVaseItem(')+functionText('function itemStyle(','function vaseColorById('),context);
for(const [id,s] of Object.entries(context.collections)){
 context.selectedStyleId=id;
 context.items=[context.newItem(s.groups.Bases[0],300,s.pose.baseY)];
 const focal=context.newItem(s.groups.Focal[0],200,300,{rotation:s.pose.rotation});
 context.seatGuidedStem(focal);
 assert(context.inMoveGoal(focal),'Actual stem tip must connect to chosen vessel');
 assert(!context.inMoveGoal({...focal,x:focal.x+25}),'A disconnected tip must not pass');
 const goal=context.moveGoal(focal);assert(Math.abs(goal.x-focal.x)<.001);
 for(const size of [55,100,145]) {focal.size=size;context.seatGuidedStem(focal);assert(context.inMoveGoal(focal));}

 const guide=context.buildTutorials(s);
 assert.equal(guide.length,7); // Style selection is step 1; the editor supplies steps 2–8.
 assert.equal(guide[0].key,'base');assert.equal(guide[6].key,'finalize');
 assert(guide[3].text.includes(String(s.pose.scale[0])));
 assert(guide.every(step=>step.why&&step.feedback));
 context.items=context.catalog.map(f=>{const n=context.newItem(f.id,275,340,{size:117,rotation:-18});assert(n.w>0&&n.h>0);assert(context.itemStyle(n).includes('scale(1.17)'));return n;});
 const restored=JSON.parse(context.snapshot());
 assert.equal(restored.styleId,id);assert.equal(restored.items.length,context.catalog.length);
 assert(restored.items.every(n=>byId.has(n.id)&&n.size===117&&n.rotation===-18));
}
console.log('PASS: five distinct collections, role groups, focal priorities and scale ranges.');
console.log('PASS: 15 unique photo files; all material and botanical offline export copies match original bytes.');
console.log('PASS: actual tutorial builder and all new scene IDs round-trip for every style.');
