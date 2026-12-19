"use strict";
// Only native material paint colors change. Ink motifs, alpha and lighting remain intact.
const CUSTOM_STUDIO_COLORS = [["Blush", "粉雾", "#D4B5B9"], ["Nude apricot", "裸杏", "#E7D2C5"], ["Misty lilac", "雾紫", "#C6C1D3"], ["Butter yellow", "奶油黄", "#EDE1B9"], ["Pearl white", "珍珠白", "#F5F0E7"], ["Ink green", "墨绿", "#252B24"], ["Moss green", "苔藓绿", "#59634C"], ["Stone gray", "岩石灰", "#92978A"], ["Driftwood", "枯木色", "#B6AA95"], ["Ivory", "象牙白", "#E8E5DA"], ["Bordeaux", "波尔多红", "#713A46"], ["Dried rose", "干枯玫瑰", "#B78C8B"], ["Antique gold", "古董金", "#B6A085"], ["Champagne", "香槟色", "#DFCEB5"], ["Cream white", "奶油白", "#F2E8D9"], ["Obsidian", "曜石黑", "#191919"], ["Charcoal", "炭灰", "#62635F"], ["Silver gray", "金属银灰", "#A7A8A5"], ["Cool beige", "冷米色", "#D2C9BA"], ["Porcelain", "瓷白", "#F5F4F0"]];
const MATERIAL_PALETTE = [
  ["Ivory", "#e7dfcc"], ["Blush", "#d4a5aa"], ["Butter", "#d9c78e"],
  ["Lilac", "#b9abc5"], ["Celadon", "#a2b8a6"], ["Sage", "#87917b"],
  ["Ink blue", "#455c77"], ["Terracotta", "#b77f63"], ["Oxblood", "#79443f"], ["Charcoal", "#43453f"]
  ,...CUSTOM_STUDIO_COLORS.map(([en,cn,hex])=>[cn,hex])
];
function recolorMaterialSvg(svg, color, keys, base) {
  if (!/^#[0-9a-f]{6}$/i.test(color)) throw new Error("Invalid material color");
  const rgb = hex => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16));
  // Catalog metadata can preserve decorative ink. New vector vessels need no custom code.
  const paints=[...svg.matchAll(/(?:fill|stop-color)=["'](#[0-9a-f]{6})["']/gi)].map(m=>m[1]);
  base=base||paints[0]||"#b6aa95";
  keys=keys?.length?keys:paints;
  const target=rgb(color), origin=rgb(base), allowed=new Set(keys.map(k=>k.toLowerCase()));
  return svg.replace(/#[0-9a-f]{6}(?![0-9a-f])/gi, original => {
    if (!allowed.has(original.toLowerCase())) return original;
    const old=rgb(original);
    return "#"+target.map((c,i)=>Math.max(0,Math.min(255,Math.round(c+(old[i]-origin[i])*.75))).toString(16).padStart(2,"0")).join("");
  });
}
