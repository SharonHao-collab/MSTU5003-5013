const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(root,'material-colors.js'),'utf8')+fs.readFileSync(path.join(root,'botanical-catalog.js'),'utf8')+fs.readFileSync(path.join(root,'arrangement-geometry.js'),'utf8')+'\nglobalThis.catalog=BOTANICAL_CATALOG;globalThis.anchors=STEM_ANCHORS;',ctx);
const materials=ctx.catalog.filter(f=>f.kind!=='botanical');
assert.equal(materials.filter(f=>f.kind==='base').length,29);assert.equal(materials.filter(f=>f.kind==='wrapping').length,28);
for(const f of materials){
 const svg=fs.readFileSync(path.join(root,f.src),'utf8');
 for(const hex of vm.runInContext('MATERIAL_PALETTE.map(p=>p[1])',ctx)){
  const edited=ctx.recolorMaterialSvg(svg,hex,f.colorKeys,f.colorBase);
  assert(edited.toLowerCase().includes(hex.toLowerCase()),`${f.name}: selected paint must appear`);
  assert.deepEqual(edited.match(/\bd="[^"]*"/g),svg.match(/\bd="[^"]*"/g),'Paint must not change geometry');
  assert.deepEqual(edited.match(/(?:opacity|viewBox|width|height)="[^"]*"/g),svg.match(/(?:opacity|viewBox|width|height)="[^"]*"/g),'Paint must preserve alpha, lighting and dimensions');
 }
}
const meiping=materials.find(f=>f.id===1101),svg=fs.readFileSync(path.join(root,meiping.src),'utf8');
assert(ctx.recolorMaterialSvg(svg,'#d4a5aa',meiping.colorKeys,meiping.colorBase).includes('#345b87'),'Blue floral decoration must survive glaze recoloring');
for(const [id,anchor] of Object.entries(ctx.anchors)) {
 for(const rotation of [-48,-24,0,26,52]) for(const size of [55,101,135]) {
  const n={id:+id,x:200,y:300,w:220,h:360,rotation,size};
  ctx.alignItemAnchor(n,anchor,{x:306,y:489});
  const tip=ctx.pointOnItem(n,anchor);assert(Math.hypot(tip.x-306,tip.y-489)<1e-7,'A rotated/scaled stem must share the physical insertion point');
 }
}
console.log('PASS: 29 native vessels and 28 wraps; all recolor without changing shapes, alpha or lighting.');
console.log('PASS: Chinese decoration preserved; all botanical anchors align through rotation and scaling.');
