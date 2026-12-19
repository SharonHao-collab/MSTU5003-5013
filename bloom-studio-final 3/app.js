"use strict";
// Embedded legacy images and catalog export copies also support offline canvas export.
const FLOWER_ASSETS = JSON.parse(
  document.getElementById("flowerAssets").textContent,
);
const $ = (id) => document.getElementById(id);
// Flower library: asset ID, label, category and default height in canvas units.
const flowerData = [
  [32, "Pink Lily", "Lilies", 350],
  [16, "White Orchid", "Orchids", 360],
  [12, "White Calla Lily", "Lilies", 350],
  [48, "Pittosporum", "Greenery", 330],
  [47, "Baby’s Breath", "Accents", 330],
  [5, "Stargazer Lily", "Lilies", 290],
  [1, "Spotted Orchid", "Orchids", 180],
  [4, "Lime Orchid", "Orchids", 170],
  [20, "White Dendrobium", "Orchids", 350],
  [22, "Teal Orchid", "Orchids", 170],
  [23, "Golden Orchid", "Orchids", 180],
  [46, "Purple Orchid", "Orchids", 180],
  [10, "Pink Anthurium", "Tropical", 310],
  [15, "Peach Anthurium", "Tropical", 280],
  [6, "Bird of Paradise", "Tropical", 370],
  [18, "Blush Hibiscus", "Tropical", 200],
  [17, "Pink Plumeria", "Tropical", 160],
  [49, "White Plumeria", "Tropical", 170],
  [14, "Green Hydrangea", "Greenery", 260],
  [45, "Monstera", "Greenery", 290],
  [36, "Tropical Leaves", "Greenery", 330],
  [26, "Blue Delphinium", "Accents", 370],
  [30, "Purple Stock", "Accents", 350],
  [39, "Pink Gladiolus", "Accents", 370],
  [19, "Forget-me-nots", "Accents", 260],
  [11, "Green Chrysanthemum", "Accents", 200],
  [28, "Orange Marigolds", "Accents", 280],
  [33, "Yellow Calla Lily", "Lilies", 330],
  [24, "Golden Lily", "Lilies", 290],
  [50, "Blue Lily", "Lilies", 300],
].map(([id, name, category, h]) => ({
  id,
  name,
  category,
  h,
  src: FLOWER_ASSETS[id],
  kind: "botanical",
  role: [45,36,48].includes(id) ? "Foliage" : [47,19,28].includes(id) ? "Filler" : [32,5,10,15,6,14,11,12,24,50,33,18].includes(id) ? "Focal" : "Secondary",
}));
const images = new Map();
const vase = {
  id: 0,
  name: "Ceramic Vase",
  category: "Vases",
  h: 190,
  src: FLOWER_ASSETS[0],
};
function preload(f) {
  const im = new Image();
  im.src = f.exportSrc || f.src;
  images.set(f.id, im);
  return im;
}
flowerData.push(vase, ...BOTANICAL_CATALOG);
// Keep homepage startup light: large new photos load when used.
flowerData.filter(f => f.id < 100).forEach(preload);
function flowerById(id) {
  return id === 0 ? vase : flowerData.find((f) => f.id === id);
}
let items = [],
  selected = null,
  history = [],
  future = [],
  bg = 0,
  mode = "free",
  step = -1,
  uid = 0,
  scale = 1,
  category = "All",
  dirty = false,
  gesture = null,
  toastTimer,
  demoTimer,
  demoAnimations = [];
const colors = ["#f8f7f0", "#e8eddf", "#f1e4e0", "#e8edf1", "#273d32", ...CUSTOM_STUDIO_COLORS.map(c=>c[2])];
const canvasColorNames=["Warm paper","Sage green","Petal pink","Mist blue","Forest green",...CUSTOM_STUDIO_COLORS.map(c=>c[1])];
const VASE_MAIN_COLORS = [
  ["clear-glass", "Clear Glass", "#DDECEF"],
  ["milk-white", "Milk White", "#F3EFE6"],
  ["champagne", "Champagne", "#F9E4C5"],
  ["blush-beige", "Blush Beige", "#D9C9C1"],
  ["rosy-brown", "Rosy Brown", "#D3968C"],
  ["dusty-rose", "Dusty Rose", "#C4A19F"],
  ["sage-green", "Sage Green", "#A8B5A2"],
  ["moss-green", "Moss Green", "#839958"],
  ["dark-green", "Dark Green", "#0A3323"],
  ["midnight-green", "Midnight Green", "#105666"],
  ["powder-blue", "Powder Blue", "#C5D6E5"],
  ["dusty-purple", "Dusty Purple", "#91869A"],
];
const VASE_COLOR_GROUPS = {
  "Studio palette": CUSTOM_STUDIO_COLORS.map(([en,cn,hex],i)=>["studio-"+i,cn+" · "+en,hex]),
  "Neutral & Porcelain": [
    ["soft-ivory", "Soft Ivory", "#FBF9EC"],
    ["beige", "Beige", "#F7F4D5"],
    ["warm-greige", "Warm Greige", "#B9A897"],
    ["soft-taupe", "Soft Taupe", "#AD9274"],
    ["warm-gray", "Warm Gray", "#AAA0A0"],
    ["stone-beige", "Stone Beige", "#BDAEA0"],
    ["soft-porcelain", "Soft Porcelain", "#DED9D4"],
    ["matte-black", "Matte Black", "#242523"],
  ],
  "Garden Greens": [
    ["brunswick-green", "Brunswick Green", "#1B4436"],
    ["deep-olive", "Deep Olive Green", "#343E02"],
    ["bright-moss", "Bright Moss Green", "#88A33B"],
    ["charcoal-olive", "Charcoal Olive", "#70716D"],
  ],
  "Rose & Earth": [
    ["buff", "Buff", "#DDAD8A"],
    ["amber-glass", "Amber Glass", "#B9783E"],
    ["terracotta", "Terracotta", "#B9684F"],
    ["cocoa-brown", "Cocoa Brown", "#927359"],
    ["ochre-gold", "Ochre Gold", "#E0BA62"],
    ["burgundy", "Burgundy", "#702F3B"],
  ],
  "Blue & Lavender": [
    ["paynes-gray", "Payne’s Gray", "#5B758C"],
    ["cobalt-blue", "Cobalt Blue", "#315A8C"],
    ["pale-lavender", "Pale Lavender", "#C9BED5"],
  ],
  "Seasonal Notes": [
    ["butter-yellow", "Butter Yellow", "#E8D28A"],
    ["blush-pink", "Blush Pink", "#D584BD"],
    ["warm-cream", "Warm Cream", "#F1DCA7"],
  ],
};
const VASE_MATERIALS = [
  ["clear-glass", "Clear Glass", "Light-catching and transparent"],
  ["frosted-glass", "Frosted Glass", "Soft, quiet translucency"],
  ["glossy-ceramic", "Glossy Ceramic", "A natural polished highlight"],
  ["matte-ceramic", "Matte Ceramic", "Velvety color and soft shadow"],
  ["porcelain", "Porcelain", "Fine, luminous and delicate"],
  ["terracotta", "Terracotta", "Warm, tactile handmade grain"],
];
const ALL_VASE_COLORS = [
  ...VASE_MAIN_COLORS,
  ...Object.values(VASE_COLOR_GROUPS).flat(),
];
const vaseStyleCache = new Map();
let pendingVaseColor = "clear-glass";
const FLORAL_STYLES = STYLE_COLLECTIONS;
const STYLE_VISUALS = {
  french: {
    image: "style-images/french-natural.png",
    keywords: [
      "Romantic",
      "Airy",
      "Organic Composition",
      "Soft Colors",
      "Vintage Vase",
    ],
  },
  ikebana: {
    image: "style-images/japanese-ikebana.png",
    keywords: [
      "Asymmetry",
      "Negative Space",
      "Natural Lines",
      "Zen",
      "Sculptural Form",
    ],
  },
  korean: {
    image: "style-images/korean-floral.png",
    keywords: [
      "Soft Pastels",
      "Delicate Layers",
      "Dreamy",
      "Elegant Wrapping",
      "Subtle Romance",
    ],
  },
  english: {
    image: "style-images/english-garden.png",
    keywords: [
      "Lush",
      "Abundant",
      "Seasonal Blooms",
      "Rich Textures",
      "Classical Elegance",
    ],
  },
  modern: {
    image: "style-images/modern-minimalist.png",
    keywords: [
      "Clean Lines",
      "Monochromatic",
      "Simplicity",
      "Architectural Form",
      "Refined Balance",
    ],
  },
};
let selectedStyleId = null;
try { const savedStyle = localStorage.getItem("bloom-studio-style-v1"); if (FLORAL_STYLES[savedStyle]) selectedStyleId = savedStyle; } catch {}
let libraryScope = selectedStyleId ? "recommended" : "all";
let pairProgress = { secondary: false, foliage: false };
let styleBeforePicker = selectedStyleId;
function isBotanicalId(id) { return flowerById(id)?.kind === "botanical"; }
function isBaseId(id) { return id === 0 || flowerById(id)?.kind === "base"; }
function isSupportId(id) { return isBaseId(id) || flowerById(id)?.kind === "wrapping"; }
function storeStyle() { try { localStorage.setItem("bloom-studio-style-v1", selectedStyleId); } catch {} }
function guidedInsertion() {
  const support=items.find(n=>isBaseId(n.id)) || items.find(n=>flowerById(n.id)?.kind==="wrapping"&&!flowerById(n.id).ribbon);
  if (!support) return {x:300,y:500};
  const f=flowerById(support.id);
  const opening=f.opening || (support.id===0?[.5,.2]:[.5,.78]);
  const point=pointOnItem(support,opening);
  return {x:point.x,y:point.y+3};
}
function moveGoal(n=items.find(n=>n.uid===selected)) {
  if (!n || !isBotanicalId(n.id)) return currentStyle().pose;
  return alignItemAnchor({...n},STEM_ANCHORS[n.id]||[.5,1],guidedInsertion());
}
function inMoveGoal(n) {
  const tip=pointOnItem(n,STEM_ANCHORS[n.id]||[.5,1]), p=guidedInsertion();
  return Math.hypot(tip.x-p.x,tip.y-p.y)<=18;
}
function seatGuidedStem(n) {
  alignItemAnchor(n,STEM_ANCHORS[n.id]||[.5,1],guidedInsertion());n.guidedInserted=true;
}
function keepGuidedInsertion(n, point) {
  if (mode === "tutorial" && isBotanicalId(n.id)) alignItemAnchor(n,STEM_ANCHORS[n.id]||[.5,1],point);
}
function inScaleGoal(n) { const [min,max] = currentStyle().pose.scale; return n.size >= min && n.size <= max; }
let stylePickerOrigin = "home";
let tutorials = [];
function currentStyle() {
  return FLORAL_STYLES[selectedStyleId] || FLORAL_STYLES.french;
}
function buildTutorials(style = currentStyle()) {
  const main = flowerById(style.groups.Focal[0]).name;
  const companion = flowerById(style.groups.Secondary[0]).name;
  const foliage = flowerById(style.groups.Foliage[0]).name;
  const [min,max] = style.pose.scale;
  return [
    {key:"base", title:"Choose an arrangement base", text:"Choose a recommended vessel, or explore another base. Wrapping can also support a hand-tied bouquet.", why:style.baseReason, feedback:"The base sets the weight and material of the composition.", target:`flower-${style.groups.Bases[0]}`, panel:"library", event:"base", group:"Bases"},
    {key:"focal", title:"Select your focal flower", text:`Try ${main}, or choose another botanical as your focal point.`, why:style.focalReason, feedback:style.principles, target:`flower-${style.groups.Focal[0]}`, panel:"library", event:"focal", group:"Focal"},
    {key:"position", title:"Give the composition direction", text:"Bring the bottom of the flower stem to the small ring at the vessel opening. Drag the flower or use the arrow keys; the stem tip is the point to align.", why:style.positionReason, feedback:"Connect the stem tip to the vessel opening. A nearby tip will settle into the insertion point.", target:"selected-flower", panel:"canvasArea", event:"move"},
    {key:"scale", title:"Balance the visual weight", text:`Set Size between ${min}% and ${max}%. This range supports the proportions of ${style.title}.`, why:style.scaleReason, feedback:`Aim for ${min}–${max}%, then judge the surrounding space.`, target:"sizeGroup", panel:"properties", event:"size"},
    {key:"pair", title:"Add a second height and foliage", text:`Add a secondary flower such as ${companion}, then a leaf or branch such as ${foliage}. Any botanical and any foliage may be used.`, why:style.pairReason, feedback:"Add one secondary flower and one foliage or branch stem.", target:`flower-${style.groups.Secondary[0]}`, panel:"library", event:"pair", group:"Secondary"},
    {key:"layers", title:"Refine front-to-back depth", text:"Select a botanical on the canvas, then use any Layer order control to refine which form sits in front.", why:style.layerReason, feedback:"One deliberate layer adjustment makes the depth legible.", target:"layerControls", panel:"properties", event:"front"},
    {key:"finalize", title:"Finalize your composition", text:"Review the whole silhouette. You can still move, scale, rotate, change materials or add a wrap before finishing.", why:style.finalTip, feedback:"Pause, review the open spaces, then finish when the composition feels resolved.", target:"finishComposition", panel:"canvasArea", event:"finalize"},
  ];
}
function showToast(msg) {
  clearTimeout(toastTimer);
  $("toast").textContent = msg;
  $("toast").classList.add("visible");
  toastTimer = setTimeout(() => $("toast").classList.remove("visible"), 2600);
}
function escapeHtml(s) {
  return s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function styleArtwork(style, styleIndex) {
  const positions = [
    [35, 4, 38, 86, -16],
    [46, 10, 39, 82, 17],
    [20, 24, 40, 72, -31],
    [55, 27, 37, 70, 30],
    [39, 31, 32, 61, 2],
  ];
  return (
    style.libraryIds
      .slice(0, 5)
      .map((id, i) => {
        const [left, top, width, height, rotation] =
          positions[(i + styleIndex) % positions.length];
        return `<img class="style-flower style-flower-${i}" src="${flowerById(id).src}" alt="" style="left:${left}%;top:${top}%;width:${width}%;height:${height}%;transform:rotate(${rotation}deg)">`;
      })
      .join("") +
    `<img class="style-vase" src="${vase.src}" alt=""><span class="style-art-line"></span>`
  );
}
function selectStyle(id) {
  if (!FLORAL_STYLES[id]) return;
  selectedStyleId = id;
  storeStyle();
  renderStylePicker();
}
function renderStylePicker() {
  // Keep the card nodes stable: rerendering on the first click destroys native dblclick.
  if (!$("styleCards").children.length) {
    $("styleCards").innerHTML = Object.entries(FLORAL_STYLES).map(([id,style]) => `<button type="button" class="style-card" data-style="${id}" aria-pressed="false" aria-describedby="stylePickerHelp"><img class="style-card-image" src="${STYLE_VISUALS[id].image}" alt="${style.title} visual reference"><span class="style-card-gradient" aria-hidden="true"></span><span class="style-card-title">${style.title}</span><span class="style-card-explore" aria-hidden="true">Explore style</span><span class="style-card-check" aria-hidden="true"></span></button>`).join("");
  }
  document.querySelectorAll("[data-style]").forEach(card => {
    const active = selectedStyleId === card.dataset.style;
    card.classList.toggle("active",active); card.setAttribute("aria-pressed",String(active));
    card.querySelector(".style-card-check").textContent = active ? "Selected" : "";
  });
  const style = selectedStyleId ? currentStyle() : null;
  $("styleContinue").disabled = !style;
  $("styleSelectionSummary").textContent = style ? `${style.title} · ${style.libraryIds.length} botanicals` : "Choose a style to explore its collection.";
  $("styleDetail").hidden = !style;
  if (!style) return;
  $("styleDetail").innerHTML = `<div class="style-detail-intro"><div><span class="collection-label">${style.cn}</span><h2>${style.title}</h2><p>${style.description}</p><p class="style-principles">${style.principles}</p></div></div>`;
}
function openStylePicker(origin = "home", reset = false) {
  stylePickerOrigin = origin;
  styleBeforePicker = selectedStyleId;
  if (mode === "tutorial") stopDemo();
  $("home").hidden = true; $("editor").hidden = true; $("stylePicker").hidden = false;
  document.body.style.overflow = ""; renderStylePicker(); window.scrollTo(0,0);
}
function closeStylePicker() {
  $("stylePicker").hidden = true;
  if (stylePickerOrigin === "home") { $("home").hidden = false; document.body.style.overflow = ""; }
  else { selectedStyleId = styleBeforePicker; $("editor").hidden = false; document.body.style.overflow = "hidden"; resizeCanvas(); if (mode === "tutorial" && step >= 0) setupStep(); }
}
function startSelectedStyle() {
  if (!selectedStyleId) return;
  storeStyle(); libraryScope = "recommended"; category = "All"; pairProgress = {secondary:false,foliage:false};
  tutorials = buildTutorials(); $("stylePicker").hidden = true; openEditor(true);
}
$("styleCards").onclick = e => { const card=e.target.closest("[data-style]"); if (card) selectStyle(card.dataset.style); };
$("styleCards").ondblclick = e => {
  const card=e.target.closest("[data-style]");
  if (!card || !window.matchMedia("(pointer:fine)").matches) return;
  selectStyle(card.dataset.style); startSelectedStyle();
};
$("styleCards").onkeydown = e => {
  const card=e.target.closest("[data-style]");
  if (card && e.key === "Enter" && !e.repeat) {e.preventDefault();selectStyle(card.dataset.style);startSelectedStyle();}
};
$("styleContinue").onclick = startSelectedStyle;
$("styleBack").onclick = closeStylePicker;
$("restartWithStyle").onclick = () => openStylePicker("tutorial");
// Undo and redo store complete, serializable scene snapshots.
function snapshot() {
  return JSON.stringify({
    items,
    bg,
    name: $("workName").value,
    styleId: selectedStyleId,
  });
}
function normalizeVaseItem(n) {
  if (n.id !== 0) return n;
  n.vaseColor ||= "clear-glass";
  n.vaseMaterial ||= "clear-glass";
  return n;
}
function checkpoint() {
  history.push(snapshot());
  if (history.length > 70) history.shift();
  future = [];
  setDirty();
}
function setDirty() {
  dirty = true;
  $("saveState").textContent = "Unsaved · A work in bloom";
}
function restore(s) {
  const a = JSON.parse(s);
  items = a.items.map(normalizeVaseItem);
  bg = a.bg;
  selectedStyleId = a.styleId || selectedStyleId;
  $("workName").value = a.name;
  selected = null;
  setDirty();
  render();
}
function undo() {
  if (mode === "tutorial" && tutorials[step]?.key !== "finalize") return wrong();
  if (!history.length) return;
  future.push(snapshot());
  restore(history.pop());
}
function redo() {
  if (mode === "tutorial" && tutorials[step]?.key !== "finalize") return wrong();
  if (!future.length) return;
  history.push(snapshot());
  restore(future.pop());
}
function sizeOf(f, h = f.h) {
  const im = images.get(f.id);
  const ratio = f.aspect || (im?.naturalWidth || 180) / (im?.naturalHeight || 300);
  return { w: h * ratio, h };
}
function newItem(id, x = 300, y = 320, overrides = {}) {
  const f = flowerById(id);
  if (!images.has(id)) preload(f);
  return normalizeVaseItem({
    uid: ++uid,
    id,
    x,
    y,
    size: 100,
    rotation: 0,
    ...sizeOf(f),
    ...overrides,
  });
}
function seed() { items = []; }
function canEvent(event) {
  if (mode !== "tutorial") return true;
  const t=tutorials[step];
  return t?.key === "finalize" || t?.event === event || (t?.key === "position" && event === "rotate");
}
function wrong(msg) {
  if (mode === "tutorial") { $("stepFeedback").textContent = msg || tutorials[step]?.feedback || "Choose the highlighted operation when you are ready."; }
  else if (msg) showToast(msg);
}
function addFlower(id,x,y) {
  const f=flowerById(id); if (!f) return;
  const t=tutorials[step];
  if (mode === "tutorial" && t?.key !== "finalize") {
    if (t?.key === "base" && !isSupportId(id)) return wrong("Begin with a vessel or a wrapping base; flowers follow in the next step.");
    if (["focal","pair"].includes(t?.key) && !isBotanicalId(id)) return wrong("Choose a botanical for this step. You can change the vessel or wrapping when finalizing.");
    if (!["base","focal","pair"].includes(t?.key)) return wrong();
  }
  checkpoint();
  const pose=currentStyle().pose;
  let position={x:x??300,y:y??(isSupportId(id)?pose.baseY:320),rotation:0};
  if (mode === "tutorial") {
    if (t.key === "focal") position={x:pose.x+75,y:pose.y,rotation:pose.rotation};
    if (t.key === "pair") {
      const leafy=currentStyle().groups.Foliage.includes(id)||currentStyle().groups.Branches.includes(id)||["Foliage","Branches"].includes(f.role);
      const [px,py,size,rotation]=leafy?pose.foliage:pose.companion;
      position={x:x??px,y:y??py,size,rotation};
      pairProgress[leafy?"foliage":"secondary"]=true;
    }
  }
  if (f.kind === "wrapping") {
    position.y=f.ribbon?530:445;
    if (f.ribbon) position.size=90;
  }
  const n=newItem(id,position.x,position.y,position);
  if (mode === "tutorial" && isBotanicalId(id)) {
    if (t.key === "focal") {
      n.guidedRole="focal";seatGuidedStem(n); n.x+=70;n.y-=40;n.guidedInserted=false;
    } else if (t.key === "pair") seatGuidedStem(n);
  }
  if (f.ribbon) items.push(n);
  else if (isSupportId(id)) items.unshift(n);
  else if (mode === "tutorial" && t?.key === "pair") items.unshift(n);
  else items.push(n);
  selected=n.uid; render();
  if (mode !== "tutorial") return showToast(`Added: ${f.name}`);
  if (t.key === "base") advance("base");
  else if (t.key === "focal") advance("focal");
  else if (t.key === "pair") {
    if (pairProgress.secondary && pairProgress.foliage) advance("pair");
    else {renderLibrary();updateStyleCoach();updateTutorialLayout();applyHighlights();runDemo();$("stepFeedback").textContent=pairProgress.secondary?"Secondary flower added. Add one leaf or branch to connect the silhouette.":"Foliage added. Add one secondary flower at a different height.";}
  }
}
// The library, scene and property controls share a single scene model.
const COLLECTION_GROUPS = ["Focal","Secondary","Filler","Foliage","Branches","Bases","Wrapping"];
function renderLibrary() {
  const style=selectedStyleId?currentStyle():null;
  const query=$("search").value.trim().toLowerCase();
  const scope=style && libraryScope === "recommended";
  const allowed=scope?new Set([...style.libraryIds,...style.groups.Bases,...style.groups.Wrapping]):null;
  const categoryRole=f=>scope?COLLECTION_GROUPS.find(g=>style.groups[g].includes(f.id)):isBaseId(f.id)?"Bases":f.kind==="wrapping"?"Wrapping":f.role;
  let flowers=flowerData.filter(f=>(!allowed||allowed.has(f.id))&&(category==="All"||categoryRole(f)===category)&&(!query||[f.name,f.designFamily,...(f.tags||[])].filter(Boolean).join(" ").toLowerCase().includes(query)));
  const materialCategory=["Bases","Wrapping"].includes(category);
  $("materialFamilyFilter").hidden=!materialCategory;
  if (materialCategory && $("materialFamily").value!=="all") flowers=flowers.filter(f=>f.designFamily===$("materialFamily").value);
  const t=mode === "tutorial"?tutorials[step]:null;
  const preferred=t?.key==="base"?"Bases":t?.key==="pair"?(pairProgress.secondary?"Foliage":"Secondary"):t?.group;
  let groups=scope?[...style.groupOrder]:[...COLLECTION_GROUPS]; if (preferred) groups=[preferred,...groups.filter(g=>g!==preferred)];
  $("flowerCount").textContent=`${flowerData.filter(f=>isBotanicalId(f.id)).length} botanicals`;
  $("collectionName").textContent=style?style.title:"All botanicals";
  $("collectionCount").textContent=scope?`${style.libraryIds.length} botanical recommendations · open to alternatives`:"Explore the complete collection";
  $("viewAllBotanicals").textContent=scope?"View All Botanicals":"Show Style Collection";
  $("viewAllBotanicals").hidden=!style;
  $("viewAllBotanicals").setAttribute("aria-pressed",String(!scope));
  $("collectionPalette").innerHTML=style?style.palette.map(c=>`<span style="--palette-color:${c}" title="${c}"></span>`).join(""):"";
  $("categories").innerHTML=["All",...COLLECTION_GROUPS].map(c=>`<button type="button" data-category="${c}" class="${c===category?"active":""}">${c}</button>`).join("");
  $("flowerGrid").innerHTML=flowers.length?groups.map(group=>{
    const groupFlowers=flowers.filter(f=>categoryRole(f)===group).sort((a,b)=>scope?style.groups[group].indexOf(a.id)-style.groups[group].indexOf(b.id):a.id-b.id);
    if (!groupFlowers.length) return "";
    return `<h3 class="library-group-title">${group === "Bases"?"Arrangement bases":group === "Wrapping"?"Wrapping materials":group}</h3>`+groupFlowers.map(f=>`<button type="button" class="flower-card ${scope?"style-recommended":""}" id="flower-${f.id}" data-flower="${f.id}" aria-label="Add ${f.name}${scope?", recommended for "+style.title:""}"><span class="add-sign" aria-hidden="true">＋</span><img src="${f.src}" alt="" loading="lazy"><span>${f.name}</span></button>`).join("");
  }).join(""):'<p class="panel-caption">No botanicals match. Try another name or view the full collection.</p>';
  if (mode === "tutorial") applyHighlights();
}
$("viewAllBotanicals").onclick=()=>{libraryScope=libraryScope==="recommended"?"all":"recommended";category="All";renderLibrary();};
$("categories").onclick=e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;renderLibrary();};
$("search").oninput=renderLibrary;
$("materialFamily").onchange=()=>{libraryScope="all";renderLibrary();};
function itemStyle(n) {
  return `left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${n.h}px;transform:translate(-50%,-50%) rotate(${n.rotation}deg) scale(${n.size / 100})`;
}
function vaseColorById(id) {
  return ALL_VASE_COLORS.find((color) => color[0] === id) || VASE_MAIN_COLORS[0];
}
function hexToRgb(hex) {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}
function styledVaseSource(n) {
  normalizeVaseItem(n);
  const color = n.materialColor ? ["custom","Custom",n.materialColor] : vaseColorById(n.vaseColor);
  const key = `${color[2]}-${n.vaseMaterial}`;
  if (vaseStyleCache.has(key)) return vaseStyleCache.get(key);
  const im = images.get(0);
  if (!im?.complete || !im.naturalWidth) return vase.src;
  const canvas = document.createElement("canvas");
  canvas.width = im.naturalWidth;
  canvas.height = im.naturalHeight;
  const ctx = canvas.getContext("2d");
  const settings = {
    "clear-glass": ["grayscale(.25) brightness(1.12) contrast(1.05)", 0.32, 0.72],
    "frosted-glass": ["grayscale(.35) brightness(1.16) contrast(.88)", 0.42, 0.84],
    "glossy-ceramic": ["grayscale(.55) contrast(1.08)", 0.7, 1],
    "matte-ceramic": ["grayscale(.7) contrast(.9) brightness(1.03)", 0.78, 1],
    porcelain: ["grayscale(.65) brightness(1.14) contrast(1.02)", 0.58, 1],
    terracotta: ["sepia(.25) grayscale(.35) contrast(.94)", 0.72, 1],
  }[n.vaseMaterial] || ["grayscale(.6)", 0.68, 1];
  ctx.filter = settings[0];
  ctx.drawImage(im, 0, 0);
  ctx.filter = "none";
  ctx.globalCompositeOperation = "source-atop";
  ctx.globalAlpha = settings[1];
  ctx.fillStyle = color[2];
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const [r, g, b] = hexToRgb(color[2]);
  const highlight = ctx.createLinearGradient(0, 0, canvas.width, 0);
  highlight.addColorStop(0, `rgba(${r},${g},${b},.08)`);
  highlight.addColorStop(0.32, "rgba(255,255,255,.34)");
  highlight.addColorStop(0.48, "rgba(255,255,255,.04)");
  highlight.addColorStop(0.82, "rgba(0,0,0,.18)");
  highlight.addColorStop(1, "rgba(0,0,0,.05)");
  ctx.globalAlpha = n.vaseMaterial === "matte-ceramic" ? 0.42 : 0.72;
  ctx.fillStyle = highlight;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (n.vaseMaterial === "terracotta") {
    ctx.globalAlpha = 0.13;
    for (let i = 0; i < 850; i += 1) {
      ctx.fillStyle = i % 2 ? "#fff" : "#4f2c1f";
      ctx.fillRect(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        1.2,
        1.2,
      );
    }
  }
  ctx.globalCompositeOperation = "destination-in";
  ctx.globalAlpha = settings[2];
  ctx.drawImage(im, 0, 0);
  const result = canvas.toDataURL("image/png");
  vaseStyleCache.set(key, result);
  return result;
}
const materialSourcePromises=new Map(), materialColorCache=new Map();
function decodeMaterialSvg(source) {
  const comma=source.indexOf(","), header=source.slice(0,comma);
  return header.includes(";base64") ? new TextDecoder().decode(Uint8Array.from(atob(source.slice(comma+1)),c=>c.charCodeAt(0))) : decodeURIComponent(source.slice(comma+1));
}
function originalMaterialSvg(f) {
  const bundled=window.BLOOM_EXPORT_ASSETS?.[f.id] || f.exportSrc || f.src;
  if (bundled?.startsWith("data:image/svg+xml")) return Promise.resolve(decodeMaterialSvg(bundled));
  if (!materialSourcePromises.has(f.id)) {
    materialSourcePromises.set(f.id,fetch(f.src).then(r=>{if(!r.ok)throw new Error("Material unavailable");return r.text();}).catch(e=>{materialSourcePromises.delete(f.id);throw e;}));
  }
  return materialSourcePromises.get(f.id);
}
async function coloredMaterialSource(n) {
  const key=n.id+":"+n.materialColor;
  if (!materialColorCache.has(key)) {
    const f=flowerById(n.id), color=n.materialColor;
    const svg=await originalMaterialSvg(f);
    const colored=recolorMaterialSvg(svg,color,f.colorKeys,f.colorBase);
    const source="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(colored);
    const ready=new Image();ready.src=source;await ready.decode();
    materialColorCache.set(key,source);
  }
  return materialColorCache.get(key);
}
const pendingMaterialRenders=new Set(), lastMaterialSources=new Map();
// A non-destructive front-wall mask: only the support below its opening hides stems.
// Sources are embedded before compositing, including when opened through file://.
const botanicalOcclusionCache=new Map(), pendingOcclusions=new Set();
function occludingSupports(n, scene=items) {
  const radius=Math.hypot(n.w,n.h)*n.size/200;
  return scene.filter(s=>isSupportId(s.id)&&s.uid!==n.uid&&!flowerById(s.id).ribbon && Math.abs(s.x-n.x)<radius+s.w*s.size/200 && Math.abs(s.y-n.y)<radius+s.h*s.size/200);
}
function occlusionKey(n, supports) {
  return JSON.stringify([n.id,n.x,n.y,n.w,n.h,n.size,n.rotation,supports.map(s=>[s.id,s.x,s.y,s.w,s.h,s.size,s.rotation,s.materialColor,s.vaseColor,s.vaseMaterial])]);
}
const supportStencilCache=new Map();
function solidSupportStencil(support,image) {
  const key=support.id+":"+(support.vaseMaterial||"");
  if (!supportStencilCache.has(key)) {
    const stencil=document.createElement("canvas");stencil.width=image.naturalWidth;stencil.height=image.naturalHeight;
    const context=stencil.getContext("2d",{willReadFrequently:true});context.drawImage(image,0,0);
    const pixels=context.getImageData(0,0,stencil.width,stencil.height);
    for(let i=3;i<pixels.data.length;i+=4) pixels.data[i]=Math.min(255,pixels.data[i]*22);
    context.putImageData(pixels,0,0);supportStencilCache.set(key,stencil);
  }
  return supportStencilCache.get(key);
}
async function occludedBotanical(n, scene=items) {
  const original=await prepareExportImage(n), supports=occludingSupports(n,scene);
  if (!supports.length) return original;
  const canvas=document.createElement("canvas");canvas.width=Math.ceil(n.w*2);canvas.height=Math.ceil(n.h*2);
  const ctx=canvas.getContext("2d");ctx.scale(2,2);ctx.drawImage(original,0,0,n.w,n.h);
  for (const support of supports) {
    const image=await prepareExportImage(support), f=flowerById(support.id);
    const opening=f.opening||(support.id===0?[.5,.2]:[.5,.78]);
    ctx.save();
    ctx.translate(n.w/2,n.h/2);ctx.scale(100/n.size,100/n.size);ctx.rotate(-n.rotation*Math.PI/180);ctx.translate(-n.x,-n.y);
    ctx.translate(support.x,support.y);ctx.rotate(support.rotation*Math.PI/180);ctx.scale(support.size/100,support.size/100);
    ctx.beginPath();ctx.rect(-support.w/2,(opening[1]-.5)*support.h,support.w,(1-opening[1])*support.h);ctx.clip();
    ctx.globalCompositeOperation="destination-out";
    ctx.drawImage(solidSupportStencil(support,image),-support.w/2,-support.h/2,support.w,support.h);
    ctx.restore();
  }
  return canvas;
}
function displayedBotanicalSource(n) {
  const original=flowerById(n.id).src, supports=occludingSupports(n);
  if (!supports.length) return original;
  const key=occlusionKey(n,supports);
  if (botanicalOcclusionCache.has(key)) return botanicalOcclusionCache.get(key);
  if (!pendingOcclusions.has(key)) {
    pendingOcclusions.add(key);
    const copy={...n}, scene=items.map(item=>({...item}));
    occludedBotanical(copy,scene).then(canvas=>{
      botanicalOcclusionCache.set(key,canvas.toDataURL("image/png"));
      if (botanicalOcclusionCache.size>160) botanicalOcclusionCache.delete(botanicalOcclusionCache.keys().next().value);
      const current=items.find(item=>item.uid===n.uid);
      if (current && occlusionKey(current,occludingSupports(current))===key) renderObjects();
    }).catch(()=>showToast("Stem masking could not load. Please try again.")).finally(()=>pendingOcclusions.delete(key));
  }
  return original;
}
let occlusionFrame=null;
function refreshOcclusionDuringGesture() {
  if (occlusionFrame!==null) return;
  occlusionFrame=requestAnimationFrame(()=>{occlusionFrame=null;if(gesture)renderObjects();});
}
function objectImage(n) {
  if (n.id===0) return styledVaseSource(n);
  const f=flowerById(n.id);
  if (isBotanicalId(n.id)) return displayedBotanicalSource(n);
  if (n.materialColor && isSupportId(n.id)) {
    const key=n.id+":"+n.materialColor;
    if (materialColorCache.has(key)) {const source=materialColorCache.get(key);lastMaterialSources.set(n.uid,source);return source;}
    if (!pendingMaterialRenders.has(key)) {
      pendingMaterialRenders.add(key);
      coloredMaterialSource({...n}).then(()=>render()).catch(()=>showToast("This material color could not load. Please try again.")).finally(()=>pendingMaterialRenders.delete(key));
    }
  }
  return n.materialColor ? (lastMaterialSources.get(n.uid)||f.src) : f.src;
}
function renderObjects() {
  const host = $("flowerObjects");
  const nodes=new Map([...host.children].map(el=>[+el.dataset.uid,el]));
  items.forEach(n=>{
    let el=nodes.get(n.uid);
    if(!el){el=document.createElement("div");el.dataset.uid=n.uid;el.innerHTML='<img alt="">';el.setAttribute("role","button");el.tabIndex=0;host.append(el);}
    nodes.delete(n.uid);
    el.className=`flower-object ${n.id===0?`vase-object material-${n.vaseMaterial}`:""} ${selected===n.uid?"selected":""}`;
    el.id=selected===n.uid?"selected-flower":"obj-"+n.uid;
    el.style.cssText=itemStyle(n);
    el.setAttribute("aria-label","On canvas: "+flowerById(n.id).name);
    const im=el.querySelector("img"),source=objectImage(n);
    if(im.getAttribute("src")!==source)im.src=source;
    el.querySelectorAll(".object-handle,.vase-glint").forEach(h=>h.remove());
    if(n.id===0)el.insertAdjacentHTML("beforeend",'<span class="vase-glint" aria-hidden="true"></span>');
    if(selected===n.uid)el.insertAdjacentHTML("beforeend",'<span class="object-handle" data-handle="scale" title="Drag to resize"></span><span class="object-handle rotate-handle" data-handle="rotate" title="Drag to rotate"></span>');
    host.append(el);
  });
  nodes.forEach(el=>el.remove());
  $("canvasEmpty").hidden = items.length > 0;
  $("objectCount").textContent =
    `${items.filter((n) => isBotanicalId(n.id)).length} stems`;
  $("artboard").style.background = colors[bg];
}
function renderControls() {
  const n = items.find((x) => x.uid === selected);
  $("noSelection").hidden = !!n;
  $("selectionControls").hidden = !n;
  if (n) {
    const f = flowerById(n.id);
    $("selectedInfo").innerHTML =
      `<img src="${objectImage(n)}" alt=""><span>${f.name}</span>`;
    $("size").value = n.size;
    $("sizeValue").textContent = Math.round(n.size) + "%";
    $("rotation").value = n.rotation;
    $("rotationValue").textContent = Math.round(n.rotation) + "°";
  }
  let removalHint=$("vaseRemovalHint");
  if(!removalHint){removalHint=document.createElement("p");removalHint.id="vaseRemovalHint";removalHint.textContent="Drag the vase outside the canvas to remove it. Undo restores it.";$("selectedInfo").after(removalHint);}
  removalHint.hidden=!n||!isBaseId(n.id);
  $("supportColorCustomizer").hidden=!n||!isSupportId(n.id);
  if (n && isSupportId(n.id)) {
    const f=flowerById(n.id), color=n.materialColor || (n.id===0?vaseColorById(n.vaseColor)[2]:f.colorBase);
    $("supportColor").value=color;$("supportColorValue").textContent=color.toUpperCase();
    $("supportColorSwatches").hidden=n.id===0;
    $("supportColorSwatches").innerHTML=MATERIAL_PALETTE.map(([name,hex])=>`<button type="button" class="vase-color-chip" data-support-color="${hex}" title="${name}" aria-label="Material color: ${name}" aria-pressed="${color===hex}"><span style="background:${hex}"></span></button>`).join("");
  }
  const isVase = n?.id === 0;
  $("vaseCustomizer").hidden = !isVase;
  if (isVase) {
    normalizeVaseItem(n);
    const color = vaseColorById(n.vaseColor);
    const material = VASE_MATERIALS.find((entry) => entry[0] === n.vaseMaterial);
    $("vaseColorName").textContent = `${color[1]} · ${color[2]}`;
    $("vaseMaterialName").textContent = material?.[1] || "Clear Glass";
    const style = selectedStyleId ? currentStyle() : null;
    $("vaseMainColors").innerHTML = VASE_MAIN_COLORS.map(
      ([id, name, hex]) =>
        `<button type="button" class="vase-color-chip ${id === n.vaseColor ? "active" : ""} ${style?.vaseColor === id ? "style-pick" : ""}" data-vase-color="${id}" title="${name} · ${hex}${style?.vaseColor === id ? " · Style recommendation" : ""}" aria-label="${name}, ${hex}${style?.vaseColor === id ? ", style recommendation" : ""}" aria-pressed="${id === n.vaseColor}"><span style="background:${hex}"></span></button>`,
    ).join("");
    $("vaseMaterials").innerHTML = VASE_MATERIALS.map(
      ([id, name, description]) =>
        `<button type="button" class="vase-material ${id === n.vaseMaterial ? "active" : ""} ${style?.vaseMaterial === id ? "style-pick" : ""}" data-vase-material="${id}" aria-pressed="${id === n.vaseMaterial}"><span class="material-sample ${id}" style="--sample-color:${color[2]}"></span><span><strong>${name}${style?.vaseMaterial === id ? " · Style pick" : ""}</strong><small>${description}</small></span></button>`,
    ).join("");
    $("vaseControlNote").innerHTML = style
      ? `<strong>${style.title} suggestion:</strong> ${style.vase}. These are starting points—you can still choose any color or finish.`
      : "Color and finish work together. Highlights and shadows stay visible for a natural, dimensional result.";
  }
  $("layers").innerHTML = items
    .slice()
    .reverse()
    .map(
      (n) =>
        `<button class="layer-row ${n.uid === selected ? "selected" : ""}" data-layer="${n.uid}" aria-label="Select layer: ${flowerById(n.id).name}"><img src="${objectImage(n)}" alt=""><span>${flowerById(n.id).name}</span><span>⋮⋮</span></button>`,
    )
    .join("");
  $("layerCount").textContent = items.length;
  $("undo").disabled = history.length === 0 || (mode === "tutorial" && tutorials[step]?.key !== "finalize");
  $("redo").disabled = future.length === 0 || (mode === "tutorial" && tutorials[step]?.key !== "finalize");
  $("swatches").innerHTML = colors
    .map(
      (c, i) =>
        `<button class="swatch ${i === bg ? "active" : ""}" data-bg="${i}" style="background:${c}" aria-label="${canvasColorNames[i]} background" title="${canvasColorNames[i]} · ${c}"></button>`,
    )
    .join("");
}
function setSupportColor(hex) {
  const n=items.find(n=>n.uid===selected);
  if (!n||!isSupportId(n.id)||!/^#[0-9a-f]{6}$/i.test(hex)||n.materialColor===hex) return;
  checkpoint();n.materialColor=hex;render();
}
$("supportColor").onchange=e=>setSupportColor(e.target.value);
$("supportColorSwatches").onclick=e=>{const b=e.target.closest("[data-support-color]");if(b)setSupportColor(b.dataset.supportColor);};
$("resetSupportColor").onclick=()=>{const n=items.find(n=>n.uid===selected);if(!n||!isSupportId(n.id))return;checkpoint();delete n.materialColor;if(n.id===0)n.vaseColor="clear-glass";render();};
$('vaseMainColors').onclick = (e) => {
  const button = e.target.closest('[data-vase-color]');
  const n = items.find((item) => item.uid === selected && item.id === 0);
  if (!button || !n) return;
  checkpoint();
  delete n.materialColor;
  n.vaseColor = button.dataset.vaseColor;
  render();
};
$('vaseMaterials').onclick = (e) => {
  const button = e.target.closest('[data-vase-material]');
  const n = items.find((item) => item.uid === selected && item.id === 0);
  if (!button || !n) return;
  checkpoint();
  n.vaseMaterial = button.dataset.vaseMaterial;
  render();
};
function renderVaseColorDialog() {
  const selectedColor = vaseColorById(pendingVaseColor);
  $('vaseDialogColorName').textContent = selectedColor[1];
  $('vaseDialogColorCode').textContent = selectedColor[2];
  $('vaseDialogPreview').style.background = selectedColor[2];
  $('vaseColorGroups').innerHTML = Object.entries(VASE_COLOR_GROUPS)
    .map(
      ([group, palette]) =>
        `<section><h3>${group}</h3><div>${palette
          .map(
            ([id, name, hex]) =>
              `<button type="button" class="vase-library-color ${id === pendingVaseColor ? "active" : ""}" data-library-color="${id}" aria-pressed="${id === pendingVaseColor}"><span style="background:${hex}"></span><strong>${name}</strong><small>${hex}</small></button>`,
          )
          .join("")}</div></section>`,
    )
    .join("");
}
$('viewAllVaseColors').onclick = () => {
  const n = items.find((item) => item.uid === selected && item.id === 0);
  if (!n) return;
  pendingVaseColor = n.vaseColor;
  renderVaseColorDialog();
  $('vaseColorDialog').showModal();
};
$('vaseColorGroups').onclick = (e) => {
  const button = e.target.closest('[data-library-color]');
  if (!button) return;
  pendingVaseColor = button.dataset.libraryColor;
  renderVaseColorDialog();
};
function closeVaseColorDialog() {
  $('vaseColorDialog').close();
}
$('vaseColorClose').onclick = closeVaseColorDialog;
$('vaseColorCancel').onclick = closeVaseColorDialog;
$('vaseColorApply').onclick = () => {
  const n = items.find((item) => item.uid === selected && item.id === 0);
  if (!n) return closeVaseColorDialog();
  checkpoint();
  n.vaseColor = pendingVaseColor;
  closeVaseColorDialog();
  render();
};
$('vaseColorDialog').addEventListener('click', (e) => {
  if (e.target === $('vaseColorDialog')) closeVaseColorDialog();
});
function render() {
  renderObjects();
  renderControls();
  if (mode === "tutorial") applyHighlights();
}
function resizeCanvas() {
  const r = $("artboardWrap").getBoundingClientRect();
  if (!r.width) return;
  scale = Math.min((r.width - 8) / 600, (r.height - 10) / 680, 1.1);
  $("artboard").style.transform = `scale(${scale})`;
}
new ResizeObserver(resizeCanvas).observe($("artboardWrap"));
function focusWorkspace(id) {
  resizeCanvas();
}
function openEditor(tutorial = false, loaded = false) {
  $("home").hidden = true;
  $("stylePicker").hidden = true;
  $("editor").hidden = false;
  document.body.style.overflow = "hidden";
  mode = tutorial ? "tutorial" : "free";
  $("modeLabel").textContent = tutorial
    ? `Guided · ${currentStyle().title}`
    : "Free studio";
  $("help").hidden = tutorial;
  focusWorkspace("canvasArea");
  if (!loaded) {
    items = [];
    selected = null;
    history = [];
    future = [];
    bg = 0;
    $("workName").value = tutorial
      ? "My first little bloom"
      : "A little happiness";
    dirty = false;
    if (tutorial) seed();
    pairProgress = {secondary:false,foliage:false};
  }
  category = "All";
  $("search").value = "";
  libraryScope = selectedStyleId ? "recommended" : "all";
  renderLibrary();
  render();
  resizeCanvas();
  if (tutorial) {
    step = 0;
    $("tutorialPanel").hidden = false;
    $("editor").classList.add("tutorial-active");
    setupStep();
  } else clearTutorial();
}
$("startTutorial").onclick = () => openStylePicker("home", true);
$("startFree").onclick = () => openEditor();
$("backHome").onclick = () => {
  if (dirty) {
    openModal(
      '<h2>Keep this little happiness?</h2><p>Save your bouquet so you can come back and keep creating.</p><div class="modal-actions"><button class="soft-btn" id="leaveWithout">Leave without saving</button><button class="primary-btn" id="saveAndLeave">Save & go home</button></div>',
    );
    $("leaveWithout").onclick = () => {
      $("modal").close();
      goHome();
    };
    $("saveAndLeave").onclick = () => {
      if (saveWork()) {
        $("modal").close();
        goHome();
      }
    };
  } else goHome();
};
function goHome() {
  clearTutorial();
  mode = "free";
  $("editor").hidden = true;
  $("stylePicker").hidden = true;
  $("home").hidden = false;
  document.body.style.overflow = "";
  window.scrollTo(0, 0);
}
$("help").onclick = () => {
  if (dirty) {
    openModal(
      '<h2>Ready for your first lesson?</h2><p>Save your current bouquet before starting a fresh guided arrangement.</p><div class="modal-actions"><button class="primary-btn" id="saveStart">Save & start tutorial</button></div>',
    );
    $("saveStart").onclick = () => {
      if (saveWork()) {
        $("modal").close();
        openStylePicker("editor");
      }
    };
  } else openStylePicker("editor");
};
function getArtPoint(x, y) {
  const r = $("artboard").getBoundingClientRect();
  return { x: (x - r.left) / scale, y: (y - r.top) / scale };
}
function inArt(x, y) {
  const r = $("artboard").getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}
// Pointer gestures cover dragging from the library and transforming canvas objects.
$("flowerGrid").addEventListener("pointerdown", (e) => {
  const b = e.target.closest("[data-flower]");
  if (!b) return;
  const id = +b.dataset.flower;
  e.preventDefault();
  b.setPointerCapture(e.pointerId);
  gesture = {
    kind: "add",
    id,
    startX: e.clientX,
    startY: e.clientY,
    moved: false,
    pointerId: e.pointerId,
  };
});
$("artboard").addEventListener("pointerdown", (e) => {
  const el = e.target.closest("[data-uid]");
  if (!el) {
    if (mode === "free") {
      selected = null;
      render();
    }
    return;
  }
  const n = items.find((x) => x.uid === +el.dataset.uid);
  if (mode === "tutorial" && tutorials[step]?.key === "layers") { selected=n.uid;render();return; }
  e.preventDefault();
  const kind=e.target.dataset.handle || "move";
  if (mode === "tutorial" && !(kind==="move"&&isBaseId(n.id)) && !canEvent(kind === "scale" ? "size" : kind === "move" ? "move" : "rotate")) {wrong();return;}
  selected = n.uid;
  const p = getArtPoint(e.clientX, e.clientY);
  gesture = {
    kind,
    n,
    startX: e.clientX,
    startY: e.clientY,
    startP: p,
    original: { ...n },
    moved: false,
    checkpointed: false,
  };
  document.body.classList.toggle("vase-dragging",kind==="move"&&isBaseId(n.id));
  $("artboard").setPointerCapture(e.pointerId);
  render();
});
window.addEventListener("pointermove", (e) => {
  if (!gesture) return;
  const g = gesture,
    dx = e.clientX - g.startX,
    dy = e.clientY - g.startY;
  if (Math.hypot(dx, dy) > 5) g.moved = true;
  if (g.kind === "add") {
    if (!g.moved) return;
    let ghost = $("dragGhost");
    if (!ghost) {
      ghost = document.createElement("img");
      ghost.id = "dragGhost";
      ghost.className = "drag-ghost";
      ghost.src = flowerById(g.id).src;
      document.body.append(ghost);
    }
    ghost.style.cssText = `width:110px;height:180px;left:${e.clientX - 55}px;top:${e.clientY - 100}px;`;
    $("artboard").style.boxShadow = inArt(e.clientX, e.clientY)
      ? "0 0 0 3px #a1b58a,0 0 35px #92a87944"
      : "";
    return;
  }
  if (!g.moved) return;
  if (!g.checkpointed) {
    checkpoint();
    g.checkpointed = true;
  }
  const n = g.n,
    p = getArtPoint(e.clientX, e.clientY);
  const preservedTip=pointOnItem(n,STEM_ANCHORS[n.id]||[.5,1]);
  if (g.kind === "move") {
    const movableVase=isBaseId(n.id);
    n.x=movableVase ? g.original.x+dx/scale : Math.max(20,Math.min(580,g.original.x+dx/scale));
    n.y=movableVase ? g.original.y+dy/scale : Math.max(20,Math.min(650,g.original.y+dy/scale));
    g.deletePending=movableVase&&vaseOutsideCanvas(n,e);
    updateRemovalPreview(g,e);
  } else if (g.kind === "scale") {
    const start = Math.hypot(g.startP.x - g.original.x, g.startP.y - g.original.y);
    n.size = Math.max(
      35,
      Math.min(
        180,
        (g.original.size * Math.hypot(p.x - g.original.x, p.y - g.original.y)) / start,
      ),
    );
  } else if (g.kind === "rotate") {
    n.rotation = Math.round(
      (Math.atan2(p.y - n.y, p.x - n.x) * 180) / Math.PI + 90,
    );
    if (n.rotation > 180) n.rotation -= 360;
  }
  if (["scale","rotate"].includes(g.kind)) keepGuidedInsertion(n,preservedTip);
  const el = $("selected-flower");
  if (el) el.style.cssText = itemStyle(n);
  if(!g.deletePending)refreshOcclusionDuringGesture();
  $("size").value = n.size;
  $("sizeValue").textContent = Math.round(n.size) + "%";
  $("rotation").value = n.rotation;
  $("rotationValue").textContent = Math.round(n.rotation) + "°";
});
function vaseOutsideCanvas(n,e) {
  // A vase can cross the edge before the user's grip point does.
  return n.x<0||n.x>600||n.y<0||n.y>680||!inArt(e.clientX,e.clientY);
}
function updateRemovalPreview(g,e) {
  document.body.classList.toggle("vase-removal-active",!!g.deletePending);
  let note=$("vaseRemovalNote");
  if(!note){note=document.createElement("div");note.id="vaseRemovalNote";note.setAttribute("role","status");note.innerHTML='<svg width="16" height="18" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 6h14M7 6V3h6v3M5 6l1 13h8l1-13M8 9v7m4-7v7"/></svg> Release to remove';document.body.append(note);}
  note.hidden=!g.deletePending;
  note.style.left=Math.max(8,Math.min(innerWidth-180,e.clientX+18))+"px";
  note.style.top=Math.max(8,Math.min(innerHeight-45,e.clientY-45))+"px";
}
function clearRemovalPreview(){document.body.classList.remove("vase-removal-active","vase-dragging");if($("vaseRemovalNote"))$("vaseRemovalNote").hidden=true;}
function finishGesture(e, cancelled = false) {
  if (!gesture) return;
  const g = gesture;
  gesture = null;
  $("dragGhost")?.remove();
  $("artboard").style.boxShadow = "";
  if (g.kind === "add") {
    if (cancelled) return;
    if (!g.moved) {
      addFlower(g.id);
      return;
    }
    if (inArt(e.clientX, e.clientY)) {
      const p = getArtPoint(e.clientX, e.clientY);
      addFlower(g.id, p.x, p.y);
    } else wrong("Almost! Drop your flower inside the canvas.");
    return;
  }
  clearRemovalPreview();
  if (cancelled) {
    Object.assign(g.n, g.original);
    if (g.checkpointed) history.pop();
    render();
    return;
  }
  if(g.kind==="move"&&g.moved&&isBaseId(g.n.id)&&vaseOutsideCanvas(g.n,e)) {
    const el=document.querySelector(`[data-uid="${g.n.uid}"]`);
    if(el){const r=el.getBoundingClientRect(),ghost=el.cloneNode(true);ghost.removeAttribute("id");ghost.className="vase-removal-ghost";ghost.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;pointer-events:none;z-index:10000;opacity:.4;`;ghost.querySelectorAll(".object-handle").forEach(h=>h.remove());document.body.append(ghost);ghost.animate([{opacity:.4},{opacity:0}],{duration:180,fill:"forwards"}).finished.finally(()=>ghost.remove());}
    items=items.filter(n=>n.uid!==g.n.uid);selected=null;render();showToast("Vase removed. Undo to restore it.");return;
  }
  render();
  if (mode === "tutorial") {
    if (g.kind === "move") {
      if (inMoveGoal(g.n)) {seatGuidedStem(g.n);render();advance("move");}
      else wrong("A little closer to the dotted circle. You have got this.");
    }
    if (g.kind === "scale" && inScaleGoal(g.n)) advance("size");
    if (g.kind === "rotate" && g.n.rotation <= -10) advance("rotate");
  }
}
window.addEventListener("pointerup", (e) => finishGesture(e));
window.addEventListener("pointercancel", (e) => finishGesture(e, true));
$("flowerGrid").addEventListener("click", (e) => {
  if (e.detail !== 0) return;
  const b = e.target.closest("[data-flower]");
  if (b) addFlower(+b.dataset.flower);
});
$("flowerObjects").addEventListener("keydown", (e) => {
  const el = e.target.closest("[data-uid]");
  if (!el) return;
  const n = items.find((x) => x.uid === +el.dataset.uid);
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    selected = n.uid;
    render();
  }
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
    e.preventDefault();
    if (mode === "tutorial" && !canEvent("move")) return wrong();
    checkpoint();
    selected = n.uid;
    n.x += e.key === "ArrowLeft" ? -10 : e.key === "ArrowRight" ? 10 : 0;
    n.y += e.key === "ArrowUp" ? -10 : e.key === "ArrowDown" ? 10 : 0;
    render();
    if (mode === "tutorial" && inMoveGoal(n)) {seatGuidedStem(n);render();advance("move");}
    document.querySelector(`[data-uid="${n.uid}"]`)?.focus();
  }
});
$("layers").onclick = (e) => {
  const b = e.target.closest("[data-layer]");
  if (!b) return;
  if (mode === "tutorial" && !["layers","finalize"].includes(tutorials[step]?.key)) return wrong();
  selected = +b.dataset.layer;
  render();
};
for (const [id, prop, evt, condition] of [
  ["size", "size", "size", (n) => inScaleGoal(n)],
  ["rotation", "rotation", "rotate", (n) => n.rotation <= -10],
]) {
  let started = false;
  $(id).addEventListener("input", () => {
    if (mode === "tutorial" && !canEvent(evt)) {
      renderControls();
      wrong();
      return;
    }
    const n = items.find((x) => x.uid === selected);
    if (!n) return;
    if (!started) {
      checkpoint();
      started = true;
    }
    const preservedTip=pointOnItem(n,STEM_ANCHORS[n.id]||[.5,1]);
    n[prop] = +$(id).value;
    keepGuidedInsertion(n,preservedTip);
    renderObjects();
    $(id + "Value").textContent =
      Math.round(n[prop]) + (id === "size" ? "%" : "°");
  });
  $(id).addEventListener("change", () => {
    started = false;
    const n = items.find((x) => x.uid === selected);
    render();
    if (n && condition(n)) advance(evt);
    else if (mode === "tutorial" && canEvent(evt))
      wrong(
        id === "size"
          ? `Try a size between ${currentStyle().pose.scale.join(" and ")}%.`
          : "Lean a little left. Try −10° or less.",
      );
  });
}
function reorder(action) {
  if (mode === "tutorial" && !canEvent("front"))
    return wrong();
  const idx = items.findIndex((n) => n.uid === selected);
  if (idx < 0) return;
  checkpoint();
  const [n] = items.splice(idx, 1);
  const to =
    action === "front"
      ? items.length
      : action === "back"
        ? 0
        : action === "forward"
          ? Math.min(idx + 1, items.length)
          : Math.max(0, idx - 1);
  items.splice(to, 0, n);
  render();
  advance("front");
}
for (const id of ["forward", "backward", "front", "back"])
  $(id).onclick = () => reorder(id);
$("duplicate").onclick = () => {
  if (mode === "tutorial" && tutorials[step]?.key !== "finalize") return wrong();
  const n = items.find((x) => x.uid === selected);
  if (!n) return;
  checkpoint();
  const clone = {
    ...n,
    uid: ++uid,
    x: Math.min(560, n.x + 25),
    y: Math.min(640, n.y + 20),
  };
  items.push(clone);
  selected = clone.uid;
  render();
  showToast("A little more of what you love. Stem duplicated.");
};
function deleteSelected() {
  if (mode === "tutorial" && tutorials[step]?.key !== "finalize") return wrong();
  if (!selected) return;
  checkpoint();
  items = items.filter((n) => n.uid !== selected);
  selected = null;
  render();
}
$("delete").onclick = deleteSelected;
$("undo").onclick = undo;
$("redo").onclick = redo;
$("clear").onclick = () => {
  if (mode === "tutorial") return wrong();
  if (!items.length) return;
  openModal(
    '<h2>Make room for a fresh idea?</h2><p>You can bring this bouquet back with Undo after clearing.</p><div class="modal-actions"><button class="soft-btn" id="cancelClear">Keep creating</button><button class="primary-btn" id="confirmClear">Clear canvas</button></div>',
  );
  $("cancelClear").onclick = () => $("modal").close();
  $("confirmClear").onclick = () => {
    checkpoint();
    items = [];
    selected = null;
    render();
    $("modal").close();
  };
};
function setBg(i) {
  if (mode === "tutorial" && tutorials[step]?.key !== "finalize") return wrong();
  checkpoint();
  bg = i;
  render();
}
$("swatches").onclick = (e) => {
  const b = e.target.closest("[data-bg]");
  if (b) setBg(+b.dataset.bg);
};
$("changeBg").onclick = () => setBg((bg + 1) % colors.length);
$("workName").oninput = setDirty;
// Local saves never leave this browser. Export uses a 2× canvas for crisp PNGs.
function saveWork() {
  try {
    localStorage.setItem(
      "bloom-studio-bouquet-v1",
      JSON.stringify({
        version: 2,
        items,
        bg,
        styleId: selectedStyleId,
        name: $("workName").value || "A little happiness",
        savedAt: Date.now(),
      }),
    );
    dirty = false;
    $("saveState").textContent = "Saved in this browser";
    showToast("Your little happiness has been saved.");
    return true;
  } catch {
    showToast(
      "Browser storage is unavailable. Export a PNG to keep your bouquet.",
    );
    return false;
  }
}
$("saveWork").onclick = saveWork;
function openModal(html) {
  $("modalContent").innerHTML = html;
  if (!$("modal").open) $("modal").showModal();
}
$("modalClose").onclick = () => $("modal").close();
$("modal").addEventListener("click", (e) => {
  if (e.target === $("modal")) {
    const r = $("modal").getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      $("modal").close();
  }
});
$("openSaved").onclick = () => {
  let data;
  try {
    data = JSON.parse(localStorage.getItem("bloom-studio-bouquet-v1"));
  } catch {}
  if (!data) {
    openModal(
      '<span class="finish-mark">✿</span><h2>Your garden is waiting</h2><p>When you finish a bouquet, click Save bouquet. Your most recent creation will be waiting here in this browser.</p><div class="modal-actions"><button class="primary-btn" id="savedStart">Make my first bouquet</button></div>',
    );
    $("savedStart").onclick = () => {
      $("modal").close();
      openStylePicker("home", true);
    };
    return;
  }
  openModal(
    `<h2>A little happiness, saved</h2><p>Your most recent bouquet, saved right here in this browser.</p><div class="saved-card"><div>${escapeHtml(data.name)}<small>${data.items.filter((n) => isBotanicalId(n.id)).length} stems · ${new Date(data.savedAt).toLocaleDateString("en-US")}</small></div><span>✿</span></div><div class="modal-actions"><button class="primary-btn" id="resumeSaved">Keep creating</button></div>`,
  );
  $("resumeSaved").onclick = () => {
    items = data.items.map(normalizeVaseItem);
    uid = Math.max(uid, ...items.map((n) => n.uid));
    bg = data.bg;
    selectedStyleId = FLORAL_STYLES[data.styleId] ? data.styleId : null;
    if (selectedStyleId) storeStyle();
    selected = null;
    history = [];
    future = [];
    $("workName").value = data.name;
    dirty = false;
    $("modal").close();
    openEditor(false, true);
    $("saveState").textContent = "Your saved bouquet is ready";
  };
};
$("aboutBtn").onclick = () =>
  openModal(
    '<span class="finish-mark">✿</span><h2>A little moment of bloom</h2><p>Start with one flower. Play with shape, color and space. There is no perfect arrangement. Just the one that feels like you.</p><p>Save keeps your latest bouquet in this browser. Export PNG lets you take your creation with you.</p><p style="font-size:12px">Interaction and flower imagery inspired by <a class="credit-link" href="https://flority.digital/" target="_blank" rel="noopener">Flority</a> · Original by Alexandra A<br>An independently redesigned interactive study.<br><a class="credit-link" href="botanicals/CREDITS.html" target="_blank" rel="noopener">Botanical photography &amp; material credits</a></p>',
  );
const exportImagePromises = new Map();
async function prepareExportImage(n) {
  if (n.id === 0) {const im=new Image();im.src=styledVaseSource(n);return im.decode().then(()=>im);}
  const f=flowerById(n.id);
  if (n.materialColor && isSupportId(n.id)) {const im=new Image();im.src=await coloredMaterialSource(n);await im.decode();return im;}
  if (!f.exportScript) {const im=images.get(n.id);return im.decode().then(()=>im);}
  if (!exportImagePromises.has(n.id)) {
    const promise=new Promise((resolve,reject)=>{
      if (window.BLOOM_EXPORT_ASSETS?.[n.id]) return resolve();
      const script=document.createElement("script");script.src=f.exportScript;
      script.onload=resolve;script.onerror=()=>{script.remove();reject(new Error(`Could not load ${f.name} for export`));};
      document.head.append(script);
    }).then(async()=>{const im=new Image();im.src=window.BLOOM_EXPORT_ASSETS[n.id];await im.decode();return im;}).catch(error=>{exportImagePromises.delete(n.id);throw error;});
    exportImagePromises.set(n.id,promise);
  }
  return exportImagePromises.get(n.id);
}
async function renderBouquetCanvas(scene = items, sceneBg = bg, options = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1360;
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.fillStyle = colors[sceneBg];
  if (!options.transparent) ctx.fillRect(0, 0, 600, 680);
  const prepared = await Promise.all(scene.map(n=>isBotanicalId(n.id)?occludedBotanical(n,scene):prepareExportImage(n)));
  for (const [index,n] of scene.entries()) {
    const im=prepared[index];
    ctx.save();
    ctx.translate(n.x, n.y);
    ctx.rotate((n.rotation * Math.PI) / 180);
    ctx.scale(n.size / 100, n.size / 100);
    ctx.drawImage(im, -n.w / 2, -n.h / 2, n.w, n.h);
    ctx.restore();
  }
  // Canvas export must wait for the same locally hosted brand font as the UI.
  await document.fonts.load('italic 400 13px "Bodoni Moda"');
  ctx.font = 'italic 400 13px "Bodoni Moda"';
  ctx.textAlign = "center";
  ctx.fillStyle = sceneBg === 4 ? "#bdc6b1" : "#969f86";
  ctx.fillText("bloom studio", 300, 656);
  return canvas;
}
async function exportPng() {
  if (!items.length)
    return showToast("Add a flower first. Then take the beauty with you.");
  const btn = $("exportWork");
  btn.disabled = true;
  try {
    const canvas = await renderBouquetCanvas();
    const rawBlob = await new Promise((r) => canvas.toBlob(r, "image/png"));
    const blob = await withBotanicalCredits(rawBlob, items);
    if (!blob) throw new Error("image");
    const a = document.createElement("a"),
      url = URL.createObjectURL(blob);
    a.href = url;
    a.download =
      ($("workName").value || "My bouquet").replace(/[\\/:*?"<>|]/g, "-") +
      ".png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    showToast("Your bouquet is ready to keep. PNG exported.");
  } catch {
    showToast("The image could not be exported. Please try again.");
  } finally {
    btn.disabled = false;
  }
}
$("exportWork").onclick = exportPng;
// Tutorial steps advance only when the corresponding operation succeeds.
function clearTutorial() {
  $("search").disabled = false;
  step = -1;
  $("tutorialPanel").hidden = true;
  $("demoCursor").hidden = true;
  $("moveTarget").hidden = true;
  $("editor").classList.remove("tutorial-active");
  delete $("editor").dataset.guidedPanel;
  const workspace=document.querySelector("#editor .workspace");
  workspace.style.removeProperty("height");
  workspace.style.removeProperty("min-height");
  for (const property of ["left","top","bottom","width","max-height","transform"]) $("tutorialPanel").style.removeProperty(property);
  document
    .querySelectorAll(".spotlight,.tutorial-muted")
    .forEach((e) => e.classList.remove("spotlight", "tutorial-muted"));
  stopDemo();
}
function tutorialTarget() {
  const t=tutorials[step];
  if (t?.key === "pair") return `flower-${currentStyle().groups[pairProgress.secondary?"Foliage":"Secondary"][0]}`;
  return t?.target;
}
function applyHighlights() {
  document.querySelectorAll(".spotlight,.tutorial-muted").forEach(e=>e.classList.remove("spotlight","tutorial-muted"));
  if (mode !== "tutorial" || step < 0) return;
  const t=tutorials[step]; if (!t) return;
  $("moveTarget").hidden=t.key!=="position";
  const insertion=guidedInsertion(); $("moveTarget").style.left=`${insertion.x-18}px`; $("moveTarget").style.top=`${insertion.y-18}px`;
  $(tutorialTarget())?.classList.add("spotlight");
  // Keep the requested full-collection browsing available during botanical steps.
  $("search").disabled=false;
}
function updateTutorialLayout() {
  const guide=$("tutorialPanel");
  const workspace=document.querySelector("#editor .workspace");
  if (mode !== "tutorial" || step < 0 || guide.hidden) return;
  const gap=12;
  guide.style.transform="none";
  if (window.innerWidth > 760) {
    // Place the existing floating card inside the inactive sidebar, never the artboard.
    workspace.style.removeProperty("height");
    workspace.style.removeProperty("min-height");
    const side=$(tutorials[step].panel === "properties" ? "library" : "properties");
    const sideRect=side.getBoundingClientRect();
    const workRect=workspace.getBoundingClientRect();
    guide.style.left=`${sideRect.left+gap}px`;
    guide.style.top=`${workRect.top+gap}px`;
    guide.style.bottom="auto";
    guide.style.width=`${Math.max(1,sideRect.width-gap*2)}px`;
    guide.style.maxHeight=`${Math.max(100,Math.min(workRect.bottom,window.innerHeight)-workRect.top-gap*2)}px`;
  } else {
    // Keep the same floating card below a fully visible, separately sized canvas.
    guide.style.left=`${gap}px`;
    guide.style.top="auto";
    guide.style.bottom=`${gap}px`;
    guide.style.width=`${window.innerWidth-gap*2}px`;
    guide.style.maxHeight=`${Math.floor(window.innerHeight*.38)}px`;
    const height=guide.getBoundingClientRect().height;
    const top=workspace.getBoundingClientRect().top;
    workspace.style.minHeight="0";
    workspace.style.height=`${Math.max(100,window.innerHeight-top-height-gap*2)}px`;
  }
  $("editor").style.setProperty("--tutorial-height",`${guide.getBoundingClientRect().height}px`);
  const target=$(tutorialTarget());
  if (target && guide.contains(target)) target.scrollIntoView({block:"nearest"});
  resizeCanvas();
}
function updateStyleCoach() {
  const style=currentStyle(), t=tutorials[step];
  const group=t?.key === "base"?"Bases":t?.key === "focal"?"Focal":t?.key === "pair"?(pairProgress.secondary?"Foliage":"Secondary"):t?.key==="finalize"?"Wrapping":"Focal";
  $("styleCoachName").textContent=style.title;
  $("styleCoachTip").textContent=t?.why || style.finalTip;
  $("styleCoachFlowers").innerHTML=style.groups[group].slice(0,3).map(id=>{const f=flowerById(id);return `<span><img src="${f.src}" alt=""><small>${group}</small><strong>${f.name}</strong></span>`}).join("");
}
function setupStep() {
  const t=tutorials[step];
  $("editor").dataset.guidedPanel=t.panel;
  $("tutorialProgress").innerHTML='<span class="done" title="Select a style"></span>'+tutorials.map((t,i)=>`<span title="${t.title}" class="${i<=step?"done":""}"></span>`).join("");
  $("stepKicker").textContent=`STEP ${step+2} OF 8 · ${currentStyle().title}`;
  $("stepTitle").textContent=t.title; $("stepText").textContent=t.text;
  $("stepFeedback").textContent=t.feedback; $("stepFeedback").style.color="";
  $("finishComposition").hidden=t.key!=="finalize";
  if (t.key === "pair") pairProgress={secondary:false,foliage:false};
  if (t.panel === "library") {category="All";$("search").value="";renderLibrary();$(t.target)?.scrollIntoView({block:"nearest"});}
  if (t.key === "finalize" && currentStyle().groups.Wrapping.length) {category="Wrapping";renderLibrary();}
  if (t.key === "layers") {selected=items.find(n=>isBotanicalId(n.id))?.uid||selected;render();}
  updateStyleCoach(); updateTutorialLayout(); focusWorkspace(t.panel);applyHighlights();
  if (t.panel === "properties") $(t.target)?.scrollIntoView({block:"nearest"});
  runDemo();
}
$("finishComposition").onclick=()=>{if(mode === "tutorial" && tutorials[step]?.key === "finalize") {if (!items.some(n=>isBotanicalId(n.id))) return wrong("Keep at least one botanical in your composition before finishing.");finishTutorial();}};
function stopDemo() {
  clearTimeout(demoTimer);
  demoAnimations.forEach((a) => a.cancel());
  demoAnimations = [];
}
function runDemo() {
  stopDemo();
  $("demoCursor").hidden=true;
  if(mode!=="tutorial"||step<0)return;
  const t=tutorials[step];
  $("stepFeedback").textContent=t.feedback;
  $("stepText").textContent=t.text;
  $("tutorialPanel").setAttribute("role","note");
  $("stepKicker").textContent=`FLORIST’S NOTE · ${step+2} OF 8 · ${currentStyle().title}`;
}
$("replayDemo").onclick = runDemo;
window.addEventListener("resize", () => {
  resizeCanvas();
  if (mode === "tutorial") {updateTutorialLayout();applyHighlights();runDemo();}
});
function advance(event) {
  if (mode !== "tutorial" || tutorials[step]?.event !== event) return;
  stopDemo();
  $("demoCursor").hidden = true;
  if (step === tutorials.length - 1) {
    finishTutorial();
    return;
  }
  step++;
  setupStep();
}
function finishTutorial() {
  const finishedStyle = currentStyle();
  clearTutorial();
  mode = "free";
  $("modeLabel").textContent = "Free studio";
  $("help").hidden = false;
  $("search").disabled = false;
  renderLibrary();
  render();
  focusWorkspace("canvasArea");
  openModal(
    `<div class="finish-content"><span class="finish-mark">✿</span><p class="eyebrow" style="justify-content:center">YOUR FIRST LITTLE BLOOM</p><h2>Look what you made.</h2><p>From one little stem to a bouquet of your own.<br>You explored the principles of ${finishedStyle.title}.</p><div class="finish-style-note"><span>ONE LAST STYLE NOTE · ${finishedStyle.cn}</span><p>${finishedStyle.finalTip}</p><small>Keep it, bend it, or mix it with another style—the arrangement is still yours.</small></div><div class="modal-actions"><button class="primary-btn" id="finishSave">Save this bouquet</button><button class="soft-btn" id="finishFree">Keep creating</button></div><button class="text-btn" id="finishRestart" style="margin-top:18px;font-size:12px;color:#8a967b">Try another style</button></div>`,
  );
  $("finishSave").onclick = () => {
    saveWork();
    $("modal").close();
  };
  $("finishFree").onclick = () => $("modal").close();
  $("finishRestart").onclick = () => {
    $("modal").close();
    openStylePicker("editor");
  };
}
$("exitTutorial").onclick = () => {
  clearTutorial();
  mode = "free";
  $("modeLabel").textContent = "Free studio";
  $("help").hidden = false;
  $("search").disabled = false;
  renderLibrary();
  render();
  focusWorkspace("canvasArea");
  showToast("The canvas is yours. Follow your curiosity.");
};
window.addEventListener("keydown", (e) => {
  if (
    $("editor").hidden ||
    $("modal").open ||
    $("giftDialog").open ||
    ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
  )
    return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
    e.preventDefault();
    e.shiftKey ? redo() : undo();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
    e.preventDefault();
    redo();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();
    saveWork();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
    e.preventDefault();
    $("duplicate").click();
  }
  if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault();
    deleteSelected();
  }
});
renderLibrary();

// Gift orders and prices are browser-local simulations. The gifting UI may
// query public address/florist directories after the recipient step; it never charges or submits an order.
const GIFT_UNIT_CENTS = 4800;
const GIFT_DELIVERY = {
  express: {
    cents: 2499,
    hours: 3,
    label: "3-hour delivery",
    promise: "Within 3 hours",
  },
  tomorrow: {
    cents: 300,
    hours: 24,
    label: "24-hour delivery",
    promise: "Within 24 hours",
  },
  unhurried: {
    cents: 0,
    hours: 72,
    label: "3-day delivery",
    promise: "Within 3 days",
  },
};
const GIFT_REFERENCE = { lat: 40.7968, lon: -73.94395 };
const GIFT_FLORIST = {
  osmId: 5978792491,
  lat: 40.79168,
  lon: -73.94536,
  name: "106 Flower Shop",
  address: "172 E. 106th St, New York, NY 10029",
  source: "https://www.106flowershopnyc.com/about/",
};
let giftQuantity = 1,
  giftDelivery = "tomorrow",
  giftStep = 1;
let giftSearchController = null,
  giftSession = 0,
  giftSubmitting = false;
let giftConfirmTimer = null,
  giftOpenedAt = null;
const giftMoney = (cents) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    cents / 100,
  );
function giftEta() {
  const when = new Date(
    (giftOpenedAt || Date.now()) + GIFT_DELIVERY[giftDelivery].hours * 3600000,
  );
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(when);
}
function giftDistanceMiles(lat, lon) {
  const rad = (v) => (v * Math.PI) / 180;
  const a =
    Math.sin(rad(lat - GIFT_REFERENCE.lat) / 2) ** 2 +
    Math.cos(rad(lat)) *
      Math.cos(rad(GIFT_REFERENCE.lat)) *
      Math.sin(rad(lon - GIFT_REFERENCE.lon) / 2) ** 2;
  return 3958.8 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
async function findGiftFlorist() {
  giftSearchController?.abort();
  const controller = new AbortController();
  giftSearchController = controller;
  const session = giftSession;
  $("giftSearchStatus").textContent = "Looking for florists near 110th St…";
  $("giftSearchStatus").classList.add("is-searching");
  $("giftRetrySearch").disabled = true;
  const timeout = setTimeout(() => controller.abort(), 5500);
  try {
    // Fixed reference coordinates only. No recipient address or payment data.
    const query = `[out:json][timeout:4];(nwr["shop"="florist"](around:1500,${GIFT_REFERENCE.lat},${GIFT_REFERENCE.lon});node(${GIFT_FLORIST.osmId}););out center tags;`;
    const response = await fetch(
      "https://overpass-api.de/api/interpreter?data=" +
        encodeURIComponent(query),
      {
        signal: controller.signal,
        credentials: "omit",
        referrerPolicy: "no-referrer",
      },
    );
    if (!response.ok) throw new Error("Map search unavailable");
    const result = await response.json();
    if (
      session !== giftSession ||
      controller !== giftSearchController ||
      !$("giftDialog").open
    )
      return;
    const shops = (result.elements || []).filter(
      (e) => e.tags?.shop === "florist",
    );
    const match = shops.find(
      (e) => e.type === "node" && e.id === GIFT_FLORIST.osmId,
    );
    if (!match) throw new Error("Using verified shop listing");
    const lat = Number(match.lat),
      lon = Number(match.lon);
    if (Number.isFinite(lat) && Number.isFinite(lon)) {
      $("giftDistance").textContent =
        `Approx. ${giftDistanceMiles(lat, lon).toFixed(1)} mi to the 110th St reference area`;
    }
    $("giftSearchStatus").textContent =
      `Nearby florist found · OpenStreetMap (${shops.length} local ${shops.length === 1 ? "listing" : "listings"})`;
  } catch {
    if (
      session === giftSession &&
      controller === giftSearchController &&
      $("giftDialog").open
    ) {
      $("giftSearchStatus").textContent =
        "Live lookup unavailable · showing verified nearby shop";
    }
  } finally {
    clearTimeout(timeout);
    if (controller === giftSearchController) {
      $("giftSearchStatus").classList.remove("is-searching");
      $("giftRetrySearch").disabled = false;
    }
  }
}
function updateGiftTotals() {
  const shipping = GIFT_DELIVERY[giftDelivery];
  $("giftQty").textContent = giftQuantity;
  $("giftMinus").disabled = giftQuantity <= 1 || giftSubmitting;
  $("giftPlus").disabled = giftQuantity >= 99 || giftSubmitting;
  $("giftSubtotalLabel").textContent = `Bouquet subtotal (${giftQuantity})`;
  $("giftSubtotal").textContent = giftMoney(GIFT_UNIT_CENTS * giftQuantity);
  $("giftShippingLabel").textContent = shipping.label;
  $("giftShipping").textContent = shipping.cents
    ? giftMoney(shipping.cents)
    : "Free";
  $("giftTotal").textContent = giftMoney(
    GIFT_UNIT_CENTS * giftQuantity + shipping.cents,
  );
  $("giftDeliveryEta").textContent = giftEta();
  $("giftSummaryEta").textContent = `A little joy by ${giftEta()}`;
  if (giftStep === 2)
    $("giftReviewDelivery").textContent = `${shipping.promise} · ${giftEta()}`;
}
function clearGiftErrors() {
  $("giftFormError").textContent = "";
  document
    .querySelectorAll(".gift-field-error")
    .forEach((e) => (e.textContent = ""));
  document
    .querySelectorAll("#giftForm [aria-invalid]")
    .forEach((e) => e.removeAttribute("aria-invalid"));
}
function markGiftError(id, message) {
  $(id).setAttribute("aria-invalid", "true");
  $(id).setAttribute("aria-describedby", id + "Error");
  $(id + "Error").textContent = message;
}
function validateGiftDelivery() {
  clearGiftErrors();
  if ($("giftRecipient").value.trim().length < 2)
    markGiftError("giftRecipient", "Please add the recipient’s name.");
  const address = $("giftAddress").value.trim();
  if (address.length < 10 || !/\d/.test(address))
    markGiftError(
      "giftAddress",
      "Add a full delivery address, including the street number.",
    );
  const phone = $("giftPhone").value.replace(/\D/g, "");
  if (phone.length < 10 || phone.length > 15)
    markGiftError(
      "giftPhone",
      "Please enter a valid contact number (10–15 digits).",
    );
  const first = $("giftDeliveryFields").querySelector('[aria-invalid="true"]');
  if (first) {
    $("giftFormError").textContent =
      "A few delivery details are missing. Complete the highlighted fields, or preview payment with sample details below.";
    first.focus();
    return false;
  }
  return true;
}
function validateGiftPayment() {
  clearGiftErrors();
  if ($("giftCardName").value.trim().length < 2)
    markGiftError("giftCardName", "Add the name on the sample card.");
  // Only the explicitly offered test card is accepted in this interactive demo.
  if ($("giftCardNumber").value.replace(/\D/g, "") !== "4242424242424242")
    markGiftError("giftCardNumber", "Use the sample card above for this demo.");
  const expiry = /^(\d{2})\/(\d{2})$/.exec($("giftExpiry").value);
  const month = expiry ? +expiry[1] : 0,
    year = expiry ? 2000 + +expiry[2] : 0;
  if (
    !expiry ||
    month < 1 ||
    month > 12 ||
    new Date(year, month, 0, 23, 59, 59).getTime() < Date.now()
  )
    markGiftError("giftExpiry", "Enter a future expiry date as MM/YY.");
  if (!/^\d{3,4}$/.test($("giftCvv").value))
    markGiftError("giftCvv", "Use a 3- or 4-digit sample code.");
  const first = $("giftPaymentFields").querySelector('[aria-invalid="true"]');
  if (first) {
    first.focus();
    return false;
  }
  return true;
}
function showGiftStep(next) {
  if (giftSubmitting) return;
  giftStep = next;
  clearGiftErrors();
  $("giftDeliveryFields").hidden = next !== 1;
  $("giftPaymentFields").hidden = next !== 2;
  $("giftContinue").hidden = next !== 1;
  $("giftPlace").hidden = next !== 2;
  $("giftPreviewPayment").hidden = next !== 1;
  $("giftStepHint").textContent =
    next === 1
      ? "Add the recipient’s name, delivery address and phone number to continue."
      : "Step 2 of 2 · Use the sample card to complete your demo gift order.";
  $("giftTitle").textContent =
    next === 1 ? "Make someone’s day." : "The finishing touch.";
  $("giftIntroText").textContent =
    next === 1
      ? "A bouquet you imagined. A little happiness for someone you love."
      : "Your gift is almost ready. Review your delivery details and add a sample payment card.";
  $("giftDeliveryStep").classList.toggle("active", next === 1);
  $("giftPaymentStep").classList.toggle("active", next === 2);
  $("giftDeliveryStep").removeAttribute("aria-current");
  $("giftPaymentStep").removeAttribute("aria-current");
  $(next === 1 ? "giftDeliveryStep" : "giftPaymentStep").setAttribute(
    "aria-current",
    "step",
  );
  if (next === 2) {
    $("giftPaymentStep").disabled = false;
    $("giftReviewName").textContent = $("giftRecipient").value.trim();
    $("giftReviewAddress").textContent = $("giftAddress").value.trim();
    const note = $("giftMessage").value.trim();
    $("giftReviewMessage").hidden = !note;
    $("giftReviewMessage").textContent = note;
  }
  updateGiftTotals();
  $("giftDialog").scrollTop = 0;
}
function clearGiftCard() {
  ["giftCardName", "giftCardNumber", "giftExpiry", "giftCvv"].forEach(
    (id) => ($(id).value = ""),
  );
}
async function openGiftCheckout() {
  if (!items.some((n) => isBotanicalId(n.id)))
    return showToast("Add a flower first, then send a little happiness.");
  if ($("modal").open) return;
  const session = ++giftSession;
  giftQuantity = 1;
  giftDelivery = "tomorrow";
  giftSubmitting = false;
  giftOpenedAt = Date.now();
  $("giftForm").reset();
  $("giftForm").inert = false;
  $("giftPaymentStep").disabled = true;
  $("giftPlace").disabled = false;
  $("giftPlace").innerHTML = "Place Gift Order <span>✿</span>";
  $("giftMessageCount").textContent = "0 / 240";
  $("giftCheckout").hidden = false;
  $("giftSuccess").hidden = true;
  $("giftBouquetName").textContent =
    $("workName").value.trim() || "A little happiness";
  const stemCount = items.filter((n) => isBotanicalId(n.id)).length;
  $("giftStemCount").textContent =
    `${stemCount} ${stemCount === 1 ? "stem" : "stems"}${items.some((n) => isBaseId(n.id)) ? " · Arrangement base" : " · Your original arrangement"}`;
  $("giftDistance").textContent =
    `Approx. ${giftDistanceMiles(GIFT_FLORIST.lat, GIFT_FLORIST.lon).toFixed(1)} mi to the 110th St reference area`;
  $("giftPreview").removeAttribute("src");
  showGiftStep(1);
  document.body.classList.add("gift-open");
  $("giftDialog").showModal();
  $("giftDialog").scrollTop = 0;
  findGiftFlorist();
  try {
    const canvas = await renderBouquetCanvas(
      items.map((n) => ({ ...n })),
      bg,
    );
    if (session === giftSession && $("giftDialog").open)
      $("giftPreview").src = canvas.toDataURL("image/png");
  } catch {
    if (session === giftSession)
      showToast(
        "The bouquet preview could not load. Close checkout and try again.",
      );
  }
}
$("sendGift").onclick = openGiftCheckout;
$("giftRetrySearch").onclick = findGiftFlorist;
$("giftClose").onclick = () => $("giftDialog").close();
$("giftReturn").onclick = () => $("giftDialog").close();
$("giftDialog").addEventListener("close", () => {
  ++giftSession;
  giftSearchController?.abort();
  clearTimeout(giftConfirmTimer);
  giftSubmitting = false;
  $("giftForm").reset();
  $("giftForm").inert = false;
  clearGiftCard();
  clearGiftErrors();
  $("giftPreview").removeAttribute("src");
  [
    "giftReviewName",
    "giftReviewAddress",
    "giftReviewMessage",
    "giftSuccessMessage",
  ].forEach((id) => ($(id).textContent = ""));
  document.body.classList.remove("gift-open");
});
$("giftMinus").onclick = () => {
  if (!giftSubmitting) {
    giftQuantity = Math.max(1, giftQuantity - 1);
    updateGiftTotals();
  }
};
$("giftPlus").onclick = () => {
  if (!giftSubmitting) {
    giftQuantity = Math.min(99, giftQuantity + 1);
    updateGiftTotals();
  }
};
document.querySelectorAll('input[name="giftDelivery"]').forEach((input) =>
  input.addEventListener("change", () => {
    if (!giftSubmitting) {
      giftDelivery = input.value;
      updateGiftTotals();
    }
  }),
);
$("giftMessage").oninput = () =>
  ($("giftMessageCount").textContent =
    `${$("giftMessage").value.length} / 240`);
function continueGiftToPayment() {
  if (!validateGiftDelivery()) return;
  showGiftStep(2);
  // Keep the payment step in view after moving focus inside the modal.
  $("giftCardName").focus({ preventScroll: true });
  $("giftDialog").scrollTo({ top: 0, behavior: "instant" });
}
$("giftContinue").onclick = continueGiftToPayment;
$("giftPreviewPayment").onclick = () => {
  $("giftRecipient").value = "Jamie Bloom";
  $("giftAddress").value = "150 E 110th St, Apt 4B, New York, NY 10029";
  $("giftPhone").value = "(212) 555-0123";
  if (!$("giftMessage").value.trim()) {
    $("giftMessage").value = "A little joy, just for you. With love, Alex.";
    $("giftMessageCount").textContent =
      `${$("giftMessage").value.length} / 240`;
  }
  continueGiftToPayment();
};
$("giftDeliveryStep").onclick = $("giftBackToDelivery").onclick = () =>
  showGiftStep(1);
$("giftPaymentStep").onclick = continueGiftToPayment;
$("giftSampleCard").onclick = () => {
  $("giftCardName").value = "Alex Bloom";
  $("giftCardNumber").value = "4242 4242 4242 4242";
  const year = (new Date().getFullYear() + 2).toString().slice(-2);
  $("giftExpiry").value = "12/" + year;
  $("giftCvv").value = "123";
  clearGiftErrors();
  $("giftPlace").focus();
};
$("giftCardNumber").oninput = (e) => {
  e.target.value = e.target.value
    .replace(/\D/g, "")
    .slice(0, 19)
    .replace(/(.{4})/g, "$1 ")
    .trim();
};
$("giftExpiry").oninput = (e) => {
  const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
  e.target.value =
    digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
};
$("giftCvv").oninput = (e) =>
  (e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4));
$("giftForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (giftSubmitting) return;
  if (giftStep !== 2) {
    $("giftContinue").click();
    return;
  }
  if (!validateGiftPayment()) return;
  const recipient = $("giftRecipient").value.trim().split(/\s+/)[0];
  const total = giftMoney(
    GIFT_UNIT_CENTS * giftQuantity + GIFT_DELIVERY[giftDelivery].cents,
  );
  const eta = giftEta(),
    quantity = giftQuantity,
    session = giftSession;
  clearGiftCard();
  giftSubmitting = true;
  $("giftForm").inert = true;
  $("giftPlace").disabled = true;
  $("giftPlace").innerHTML =
    '<span class="gift-button-spinner"></span> Wrapping a little happiness…';
  // This brief delay is a local presentation animation, never a payment request.
  giftConfirmTimer = setTimeout(() => {
    if (session !== giftSession || !$("giftDialog").open) return;
    $("giftCheckout").hidden = true;
    $("giftSuccess").hidden = false;
    $("giftSuccessMessage").textContent =
      `A bouquet of your imagination, with ${recipient} in mind. Your demo gift order is complete.`;
    $("giftOrderNumber").textContent =
      "BLOOM-DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    $("giftSuccessEta").textContent = eta;
    $("giftSuccessQuantity").textContent =
      `${quantity} ${quantity === 1 ? "bouquet" : "bouquets"}`;
    $("giftSuccessTotal").textContent = total;
    $("giftDialog").scrollTop = 0;
    $("giftSuccessTitle").tabIndex = -1;
    $("giftSuccessTitle").focus();
    for (let i = 0; i < 20; i++) {
      const petal = document.createElement("span");
      petal.className = "gift-celebration-petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--petal-drift", `${Math.random() * 150 - 75}px`);
      petal.style.background = ["#c6d2b5", "#e3b7b6", "#e4d7aa"][i % 3];
      petal.style.animationDelay = `${Math.random() * 0.7}s`;
      $("giftSuccess").append(petal);
      setTimeout(() => petal.remove(), 3500);
    }
  }, 1000);
});
