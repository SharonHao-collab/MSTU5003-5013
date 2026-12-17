"use strict";
// Images are embedded in the HTML so this three-file site works without a server.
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
  im.src = f.src;
  images.set(f.id, im);
  return im;
}
flowerData.push(vase);
flowerData.forEach(preload);
function flowerById(id) {
  return id === 0 ? vase : flowerData.find((f) => f.id === id);
}
const heroSpec = [
  [48, 21, 8, 58, 72, -32],
  [48, 29, 9, 52, 70, 28],
  [16, 31, 0, 42, 74, 15],
  [32, 14, 6, 59, 78, -12],
  [12, 33, 13, 45, 68, 20],
  [47, 9, 18, 56, 63, -29],
  [32, 26, 18, 51, 66, 13],
  [17, 47, 45, 22, 25, -12],
];
$("heroBouquet").innerHTML =
  heroSpec
    .map(
      ([id, l, t, w, h, r]) =>
        `<img src="${flowerById(id).src}" alt="" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%;transform:rotate(${r}deg)">`,
    )
    .join("") + `<img class="hero-vase" src="${vase.src}" alt="Ceramic Vase">`;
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
const colors = ["#f8f7f0", "#e8eddf", "#f1e4e0", "#e8edf1", "#273d32"];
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
const FLORAL_STYLES = {
  french: {
    title: "French Natural Style",
    cn: "法式自然风",
    description:
      "Romantic, light and intentionally undone. Stems keep their natural direction instead of forming a perfect outline.",
    palette: ["#F9E4C5", "#D3968C", "#C9BED5", "#839958"],
    composition: "Airy asymmetry · relaxed height changes · soft negative space",
    vase: "Vintage ceramic or clear glass with a softly curved silhouette",
    flowers: "Rose, peony, ranunculus · sweet pea, daisy, lace flower, eucalyptus",
    libraryIds: [32, 16, 47, 48, 17],
    vaseColor: "champagne",
    vaseMaterial: "clear-glass",
    tips: [
      "Begin with one romantic focal stem and let its natural bend set the direction.",
      "Place the focal flower slightly off-center; a little imbalance creates ease.",
      "Keep the focal bloom generous, but leave breathing room around its petals.",
      "A gentle lean feels more natural than a perfectly upright stem.",
      "Bring the focal flower forward without hiding the loose greenery behind it.",
      "Pair the focal flower with a paler bloom at a different height.",
      "Finish with an airy accent, leaving a few deliberate gaps between stems.",
    ],
    finalTip:
      "Step back and soften anything that feels too symmetrical. One wandering stem can make the arrangement feel effortless.",
  },
  ikebana: {
    title: "Japanese Ikebana",
    cn: "日式花道",
    description:
      "A study of line, quiet space and the meaning of each stem. The empty areas are as active as the flowers.",
    palette: ["#A8B5A2", "#FBF9EC", "#BDAEA0", "#702F3B"],
    composition: "Linear asymmetry · strong directional line · generous empty space",
    vase: "Shallow vessel, minimal pottery or a slender architectural vase",
    flowers: "Iris, lily, orchid · branch, long leaf and one restrained accent",
    libraryIds: [12, 16, 48, 22, 45],
    vaseColor: "milk-white",
    vaseMaterial: "matte-ceramic",
    tips: [
      "Choose one clear line flower; every stem should have a reason to be present.",
      "Move the focal stem away from the center and protect the open space beside it.",
      "Increase scale only enough to make the line legible—restraint is part of the form.",
      "Use rotation to reveal the stem’s gesture rather than facing every bloom forward.",
      "Keep the primary line visible and avoid stacking several flowers directly over it.",
      "Add one contrasting stem at a lower angle to create a quiet relationship.",
      "Use a single accent sparingly; stop before the empty space disappears.",
    ],
    finalTip:
      "Remove anything that repeats an idea already expressed. Clarity, line and silence are the finishing touches.",
  },
  korean: {
    title: "Korean Floral Style",
    cn: "韩式花艺",
    description:
      "Soft, refined and full of air. Gentle color transitions and small distances between blooms create romance without heaviness.",
    palette: ["#D584BD", "#E8D28A", "#C5D6E5", "#C9BED5"],
    composition: "Light volume · soft curves · delicate spacing and layered pastels",
    vase: "Cream ceramic or a transparent curved glass vase",
    flowers: "Tulip, ranunculus, rose · lisianthus, sweet pea, baby’s breath",
    libraryIds: [32, 18, 47, 17, 49],
    vaseColor: "milk-white",
    vaseMaterial: "glossy-ceramic",
    tips: [
      "Start with a soft-colored focal flower that can anchor a gentle pastel transition.",
      "Place the first bloom just off-center and keep the silhouette light rather than dense.",
      "Let the focal flower feel full, while preserving a halo of air around it.",
      "A subtle curve creates softness; avoid sharp, dramatic angles.",
      "Keep the hero bloom visible while allowing nearby petals to overlap lightly.",
      "Add a second pastel bloom with a neighboring hue, not an exact color match.",
      "Scatter a fine accent lightly to create atmosphere instead of filling every gap.",
    ],
    finalTip:
      "Check the transitions between colors and heights. Soften any abrupt jump with one small, airy stem.",
  },
  english: {
    title: "English Garden Style",
    cn: "英式花园风",
    description:
      "Abundant and layered, as if several plants grew together in a garden border. Variety is held together by natural rhythm.",
    palette: ["#D3968C", "#91869A", "#E8D28A", "#839958"],
    composition: "Full volume · layered depth · clustered color with lively edges",
    vase: "Vintage porcelain, wide-mouth vase or a classical garden vessel",
    flowers: "Garden rose, peony, dahlia, hydrangea · delphinium, foxglove, daisy, greenery",
    libraryIds: [14, 30, 39, 28, 47, 48],
    vaseColor: "soft-ivory",
    vaseMaterial: "porcelain",
    tips: [
      "Begin with a generous mass flower to establish the garden’s center of gravity.",
      "Set the first bloom slightly low, leaving room for taller flowers to rise behind it.",
      "A fuller focal bloom supports the abundant garden character.",
      "Use a small tilt so the cluster grows outward rather than forming a rigid dome.",
      "Keep the mass flower forward, with taller line flowers creating depth behind it.",
      "Add a contrasting vertical flower to build a second layer of height and color.",
      "Finish with a small accent and greenery around the edges—not only in the center.",
    ],
    finalTip:
      "Look for depth from front to back. Add variety at the edges, but keep one dominant cluster so abundance still feels intentional.",
  },
  modern: {
    title: "Modern Minimalist Style",
    cn: "现代极简风",
    description:
      "Controlled, sculptural and visually precise. Fewer flowers, reduced color and one unmistakable focal gesture create impact.",
    palette: ["#242523", "#FBF9EC", "#B9A897", "#B9684F"],
    composition: "Geometric structure · limited palette · one decisive focal point",
    vase: "Geometric monochrome ceramic or a sculptural statement vessel",
    flowers: "Calla lily, anthurium, orchid, tulip · one linear leaf or branch",
    libraryIds: [10, 12, 16, 45, 22],
    vaseColor: "matte-black",
    vaseMaterial: "matte-ceramic",
    tips: [
      "Choose one sculptural flower with a strong silhouette and clear visual weight.",
      "Position it decisively off-center; avoid small, uncertain adjustments.",
      "Scale the focal form boldly enough to read as a single graphic gesture.",
      "Use a clean angle that reinforces structure rather than softness.",
      "Keep the focal shape unobstructed and let secondary elements sit clearly behind it.",
      "Add one contrasting form, not another competing focal flower.",
      "Finish with a single linear accent and stop while the composition still feels spare.",
    ],
    finalTip:
      "Remove visual noise. If two elements compete, keep the stronger one and let the remaining negative space complete the design.",
  },
};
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
let stylePickerOrigin = "home";
let tutorials = [];
function currentStyle() {
  return FLORAL_STYLES[selectedStyleId] || FLORAL_STYLES.french;
}
function buildTutorials(style = currentStyle()) {
  const [mainId, companionId, accentId] = style.libraryIds;
  const main = flowerById(mainId).name;
  const companion = flowerById(companionId).name;
  const accent = flowerById(accentId).name;
  return [
    {
      title: "It starts with one flower",
      text: `Drag the highlighted ${main} onto the canvas. Clicking it works, too.`,
      target: `flower-${mainId}`,
      panel: "library",
      event: `add${mainId}`,
    },
    {
      title: "Find its happy place",
      text: `Move your ${main} into the dotted circle. Its placement begins the ${style.title} composition.`,
      target: "selected-flower",
      panel: "canvasArea",
      event: "move",
    },
    {
      title: "Give it room to bloom",
      text: "Slide Size to the right. Try 112% or a little more.",
      target: "sizeGroup",
      panel: "properties",
      event: "size",
    },
    {
      title: "A little tilt, a little character",
      text: "Slide Rotation to −10° or less and watch the line of the arrangement change.",
      target: "rotationGroup",
      panel: "properties",
      event: "rotate",
    },
    {
      title: "Let your star shine",
      text: `Click Bring to front to keep the ${main} as your visual focus.`,
      target: "layerControls",
      panel: "properties",
      event: "front",
    },
    {
      title: "Meet its new best friend",
      text: `Add the highlighted ${companion}. It is a style-aware suggestion, not a rule.`,
      target: `flower-${companionId}`,
      panel: "library",
      event: `add${companionId}`,
    },
    {
      title: "One last touch of magic",
      text: `Add ${accent} as a finishing accent, or explore another flower after the guide.`,
      target: `flower-${accentId}`,
      panel: "library",
      event: `add${accentId}`,
    },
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
function renderStylePicker() {
  $("styleCards").innerHTML = Object.entries(FLORAL_STYLES)
    .map(([id, style], index) => {
      const active = selectedStyleId === id;
      const visual = STYLE_VISUALS[id];
      return `<button type="button" class="style-card ${active ? "active" : ""}" data-style="${id}" aria-pressed="${active}">
        <img class="style-card-image" src="${visual.image}" alt="${style.title} visual reference">
        <span class="style-card-gradient" aria-hidden="true"></span>
        <span class="style-card-title">${style.title}</span>
        <span class="style-card-overlay">
          <span class="style-card-overline">AESTHETIC NOTES · 0${index + 1}</span>
          <span class="style-card-keywords">${visual.keywords.join(" · ")}</span>
        </span>
        <span class="style-card-check">${active ? "✓ Selected" : ""}</span>
      </button>`;
    })
    .join("");
  const style = selectedStyleId ? currentStyle() : null;
  $("styleContinue").disabled = !style;
  $("styleSelectionSummary").innerHTML = style
    ? `<strong>${style.title}</strong> · ${style.cn} — recommendations will stay flexible.`
    : "Choose the style that feels closest to you.";
}
function openStylePicker(origin = "home", reset = false) {
  stylePickerOrigin = origin;
  if (reset) selectedStyleId = null;
  if (mode === "tutorial") stopDemo();
  $("home").hidden = true;
  $("editor").hidden = true;
  $("stylePicker").hidden = false;
  document.body.style.overflow = "";
  renderStylePicker();
  window.scrollTo(0, 0);
}
function closeStylePicker() {
  $("stylePicker").hidden = true;
  if (stylePickerOrigin === "home") {
    $("home").hidden = false;
    document.body.style.overflow = "";
  } else {
    $("editor").hidden = false;
    document.body.style.overflow = "hidden";
    resizeCanvas();
    if (mode === "tutorial" && step >= 0) setupStep();
  }
}
$("styleCards").onclick = (e) => {
  const card = e.target.closest("[data-style]");
  if (!card) return;
  selectedStyleId = card.dataset.style;
  renderStylePicker();
  document
    .querySelector(`[data-style="${selectedStyleId}"]`)
    ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
};
$("styleContinue").onclick = () => {
  if (!selectedStyleId) return;
  tutorials = buildTutorials();
  $("stylePicker").hidden = true;
  openEditor(true);
};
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
  if (mode === "tutorial") return wrong();
  if (!history.length) return;
  future.push(snapshot());
  restore(history.pop());
}
function redo() {
  if (mode === "tutorial") return wrong();
  if (!future.length) return;
  history.push(snapshot());
  restore(future.pop());
}
function sizeOf(f, h = f.h) {
  const im = images.get(f.id);
  const ratio = (im?.naturalWidth || 180) / (im?.naturalHeight || 300);
  return { w: h * ratio, h };
}
function newItem(id, x = 300, y = 320, overrides = {}) {
  const f = flowerById(id);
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
function seed() {
  const style = currentStyle();
  const greeneryId =
    style.libraryIds.find((id) => flowerById(id).category === "Greenery") || 48;
  const restrained = ["ikebana", "modern"].includes(selectedStyleId);
  items = [
    newItem(greeneryId, restrained ? 260 : 250, 315, {
      rotation: -24,
      h: 350,
      w: sizeOf(flowerById(greeneryId), 350).w,
    }),
    ...(restrained
      ? []
      : [
          newItem(greeneryId, 345, 315, {
            rotation: 23,
            h: 330,
            w: sizeOf(flowerById(greeneryId), 330).w,
          }),
        ]),
    newItem(0, 300, 520, {
      vaseColor: style.vaseColor,
      vaseMaterial: style.vaseMaterial,
    }),
  ];
}
function canEvent(e) {
  return mode !== "tutorial" || tutorials[step]?.event === e;
}
function wrong(msg = "No rush. Try the highlighted step first.") {
  if (mode === "tutorial") {
    $("stepFeedback").textContent = msg;
    $("stepFeedback").style.color = "#a67f65";
    setTimeout(() => {
      if (mode === "tutorial") {
        $("stepFeedback").textContent = "Follow the cursor. Give it a try.";
        $("stepFeedback").style.color = "";
      }
    }, 2400);
  } else showToast(msg);
}
function addFlower(id, x, y) {
  if (mode === "tutorial" && !canEvent("add" + id)) {
    wrong("Try the highlighted flower. It is waiting for you.");
    return;
  }
  checkpoint();
  const n = newItem(
    id,
    x ?? (id === 12 ? 355 : id === 47 ? 230 : 300),
    y ?? (id === 0 ? 520 : id === 47 ? 350 : 310),
  );
  if (mode === "tutorial" && step === 0) {
    n.x = 335;
    n.y = 245;
    items.unshift(n);
  } else {
    if (mode === "tutorial" && step === 5) {
      n.x = 372;
      n.y = 325;
    }
    if (mode === "tutorial" && step === 6) {
      n.x = 225;
      n.y = 355;
    }
    items.push(n);
  }
  selected = n.uid;
  render();
  if (mode === "tutorial") advance("add" + id);
  else showToast(`Added: ${flowerById(id).name}`);
}
// The library, scene and property controls share a single scene model.
function renderLibrary() {
  const query = $("search").value.trim();
  let flowers = flowerData.filter(
    (f) =>
      (category === "All" || category === f.category) &&
      (!query || f.name.toLowerCase().includes(query.toLowerCase())),
  );
  const styleIds = selectedStyleId ? currentStyle().libraryIds : [];
  if (mode === "tutorial") {
    flowers = flowers.slice().sort((a, b) => {
      const ai = styleIds.indexOf(a.id);
      const bi = styleIds.indexOf(b.id);
      return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
    });
  }
  $("flowerCount").textContent = `${flowerData.length} varieties`;
  $("flowerGrid").innerHTML = flowers.length
    ? flowers
        .map(
          (f) => {
            const recommended = mode === "tutorial" && styleIds.includes(f.id);
            return `<button class="flower-card ${recommended ? "style-recommended" : ""}" id="flower-${f.id}" data-flower="${f.id}" aria-label="Add ${f.name}${recommended ? ", recommended for " + currentStyle().title : ""}">${recommended ? '<span class="style-recommended-badge">STYLE PICK</span>' : ""}<span class="add-sign">＋</span><img src="${f.src}" alt=""><span>${f.name}</span></button>`;
          },
        )
        .join("")
    : '<p class="panel-caption">No blooms found. Try another name?</p>';
  if (mode === "tutorial") applyHighlights();
}
$("categories").innerHTML = [
  "All",
  "Lilies",
  "Orchids",
  "Greenery",
  "Tropical",
  "Accents",
  "Vases",
]
  .map(
    (c) =>
      `<button data-category="${c}" class="${c === category ? "active" : ""}">${c}</button>`,
  )
  .join("");
$("categories").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (mode === "tutorial") return wrong();
  category = b.dataset.category;
  document
    .querySelectorAll("[data-category]")
    .forEach((x) => x.classList.toggle("active", x === b));
  renderLibrary();
};
$("search").oninput = renderLibrary;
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
  const color = vaseColorById(n.vaseColor);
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
function objectImage(n) {
  return n.id === 0 ? styledVaseSource(n) : flowerById(n.id).src;
}
function renderObjects() {
  const host = $("flowerObjects");
  host.innerHTML = items
    .map(
      (n) =>
        `<div class="flower-object ${n.id === 0 ? `vase-object material-${n.vaseMaterial}` : ""} ${selected === n.uid ? "selected" : ""}" data-uid="${n.uid}" id="${selected === n.uid ? "selected-flower" : "obj-" + n.uid}" style="${itemStyle(n)}" role="button" tabindex="0" aria-label="On canvas: ${flowerById(n.id).name}"><img src="${objectImage(n)}" alt="">${n.id === 0 ? '<span class="vase-glint" aria-hidden="true"></span>' : ""}${selected === n.uid ? '<span class="object-handle" data-handle="scale" title="Drag to resize"></span><span class="object-handle rotate-handle" data-handle="rotate" title="Drag to rotate"></span>' : ""}</div>`,
    )
    .join("");
  $("canvasEmpty").hidden = items.length > 0;
  $("objectCount").textContent =
    `${items.filter((n) => n.id !== 0).length} stems`;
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
  $("undo").disabled = history.length === 0 || mode === "tutorial";
  $("redo").disabled = future.length === 0 || mode === "tutorial";
  $("swatches").innerHTML = colors
    .map(
      (c, i) =>
        `<button class="swatch ${i === bg ? "active" : ""}" data-bg="${i}" style="background:${c}" aria-label="${["Warm paper", "Sage green", "Petal pink", "Mist blue", "Forest green"][i]} background"></button>`,
    )
    .join("");
}
$('vaseMainColors').onclick = (e) => {
  const button = e.target.closest('[data-vase-color]');
  const n = items.find((item) => item.uid === selected && item.id === 0);
  if (!button || !n) return;
  checkpoint();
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
  }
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
  if (mode === "tutorial" && !canEvent("add" + id)) {
    wrong("Pick the highlighted flower. You are doing great.");
    return;
  }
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
  if (
    mode === "tutorial" &&
    !["move", "size", "rotate"].includes(tutorials[step]?.event)
  ) {
    wrong();
    return;
  }
  if (mode === "tutorial" && n.uid !== selected) {
    wrong("Let us work on the Pink Lily first.");
    return;
  }
  e.preventDefault();
  const kind = e.target.dataset.handle || "move";
  if (
    mode === "tutorial" &&
    kind !== tutorials[step].event &&
    !(kind === "scale" && tutorials[step].event === "size")
  ) {
    wrong();
    return;
  }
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
  if (g.kind === "move") {
    n.x = Math.max(20, Math.min(580, g.original.x + dx / scale));
    n.y = Math.max(20, Math.min(650, g.original.y + dy / scale));
  } else if (g.kind === "scale") {
    const start = Math.hypot(g.startP.x - n.x, g.startP.y - n.y);
    n.size = Math.max(
      35,
      Math.min(
        180,
        (g.original.size * Math.hypot(p.x - n.x, p.y - n.y)) / start,
      ),
    );
  } else if (g.kind === "rotate") {
    n.rotation = Math.round(
      (Math.atan2(p.y - n.y, p.x - n.x) * 180) / Math.PI + 90,
    );
    if (n.rotation > 180) n.rotation -= 360;
  }
  const el = $("selected-flower");
  if (el) el.style.cssText = itemStyle(n);
  $("size").value = n.size;
  $("sizeValue").textContent = Math.round(n.size) + "%";
  $("rotation").value = n.rotation;
  $("rotationValue").textContent = Math.round(n.rotation) + "°";
});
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
  if (cancelled) {
    Object.assign(g.n, g.original);
    if (g.checkpointed) history.pop();
    render();
    return;
  }
  render();
  if (mode === "tutorial") {
    if (g.kind === "move") {
      if (Math.hypot(g.n.x - 290, g.n.y - 345) < 75) advance("move");
      else wrong("A little closer to the dotted circle. You have got this.");
    }
    if (g.kind === "scale" && g.n.size >= 112) advance("size");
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
    if (Math.hypot(n.x - 290, n.y - 345) < 75) advance("move");
    document.querySelector(`[data-uid="${n.uid}"]`)?.focus();
  }
});
$("layers").onclick = (e) => {
  const b = e.target.closest("[data-layer]");
  if (!b) return;
  if (mode === "tutorial") return wrong();
  selected = +b.dataset.layer;
  render();
};
for (const [id, prop, evt, condition] of [
  ["size", "size", "size", (n) => n.size >= 112],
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
    n[prop] = +$(id).value;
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
          ? "A little bigger. Try 112% or more."
          : "Lean a little left. Try −10° or less.",
      );
  });
}
function reorder(action) {
  if (mode === "tutorial" && !(action === "front" && canEvent("front")))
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
  if (action === "front") advance("front");
}
for (const id of ["forward", "backward", "front", "back"])
  $(id).onclick = () => reorder(id);
$("duplicate").onclick = () => {
  if (mode === "tutorial") return wrong();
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
  if (mode === "tutorial") return wrong();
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
  if (mode === "tutorial") return wrong();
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
        version: 1,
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
    `<h2>A little happiness, saved</h2><p>Your most recent bouquet, saved right here in this browser.</p><div class="saved-card"><div>${escapeHtml(data.name)}<small>${data.items.filter((n) => n.id !== 0).length} stems · ${new Date(data.savedAt).toLocaleDateString("en-US")}</small></div><span>✿</span></div><div class="modal-actions"><button class="primary-btn" id="resumeSaved">Keep creating</button></div>`,
  );
  $("resumeSaved").onclick = () => {
    items = data.items.map(normalizeVaseItem);
    uid = Math.max(uid, ...items.map((n) => n.uid));
    bg = data.bg;
    selectedStyleId = data.styleId || null;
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
    '<span class="finish-mark">✿</span><h2>A little moment of bloom</h2><p>Start with one flower. Play with shape, color and space. There is no perfect arrangement. Just the one that feels like you.</p><p>Save keeps your latest bouquet in this browser. Export PNG lets you take your creation with you.</p><p style="font-size:12px">Interaction and flower imagery inspired by <a class="credit-link" href="https://flority.digital/" target="_blank" rel="noopener">Flority</a> · Original by Alexandra A<br>An independently redesigned interactive study.</p>',
  );
async function renderBouquetCanvas(scene = items, sceneBg = bg) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1360;
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.fillStyle = colors[sceneBg];
  ctx.fillRect(0, 0, 600, 680);
  for (const n of scene) {
    const im = n.id === 0 ? new Image() : images.get(n.id);
    if (n.id === 0) im.src = styledVaseSource(n);
    if (!im.complete)
      await new Promise((resolve, reject) => {
        im.onload = resolve;
        im.onerror = reject;
      });
    ctx.save();
    ctx.translate(n.x, n.y);
    ctx.rotate((n.rotation * Math.PI) / 180);
    ctx.scale(n.size / 100, n.size / 100);
    ctx.drawImage(im, -n.w / 2, -n.h / 2, n.w, n.h);
    ctx.restore();
  }
  ctx.font = "italic 13px Georgia";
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
    const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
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
  document
    .querySelectorAll(".spotlight,.tutorial-muted")
    .forEach((e) => e.classList.remove("spotlight", "tutorial-muted"));
  stopDemo();
}
function applyHighlights() {
  if (mode !== "tutorial" || step < 0) return;
  document
    .querySelectorAll(".spotlight,.tutorial-muted")
    .forEach((e) => e.classList.remove("spotlight", "tutorial-muted"));
  const t = tutorials[step];
  if (!t) return;
  $("moveTarget").hidden = step !== 1;
  const target = $(t.target);
  if (target) target.classList.add("spotlight");
  if (t.panel !== "library") $("library").classList.add("tutorial-muted");
  if (t.panel !== "properties") $("properties").classList.add("tutorial-muted");
  if (t.panel === "properties") {
    $("layersSection").classList.add("tutorial-muted");
    ["sizeGroup", "rotationGroup", "layerControls"].forEach((id) => {
      if (id !== t.target) $(id).classList.add("tutorial-muted");
    });
  }
  if (t.panel === "library") {
    $("categories").classList.add("tutorial-muted");
    $("search").disabled = true;
    document.querySelectorAll(".flower-card").forEach((b) => {
      if (b.id !== t.target) b.classList.add("tutorial-muted");
    });
  } else $("search").disabled = false;
}
function updateStyleCoach() {
  const style = currentStyle();
  const selectedFlower = items.find(
    (item) => item.uid === selected && item.id !== 0,
  );
  const anchor = selectedFlower || items.find((item) => item.id !== 0);
  const suggestions = style.libraryIds
    .filter((id) => id !== anchor?.id)
    .slice(0, 3)
    .map((id) => flowerById(id));
  $("styleCoachName").textContent = `${style.title} · ${style.cn}`;
  $("styleCoachTip").textContent = style.tips[step] || style.tips[0];
  $("styleCoachFlowers").innerHTML = suggestions
    .map(
      (flower, index) =>
        `<span><img src="${flower.src}" alt=""><small>${index === 0 ? "Pair next" : "Also works"}</small><strong>${flower.name}</strong></span>`,
    )
    .join("");
}
function setupStep() {
  const t = tutorials[step];
  $("tutorialProgress").innerHTML = tutorials
    .map((_, i) => `<span class="${i <= step ? "done" : ""}"></span>`)
    .join("");
  $("stepKicker").textContent =
    `YOUR FIRST BOUQUET · ${step + 1} / ${tutorials.length}`;
  $("stepTitle").textContent = t.title;
  $("stepText").textContent = t.text;
  updateStyleCoach();
  $("stepFeedback").textContent = step
    ? "Beautifully done. One little step at a time."
    : "Follow the cursor. Give it a try.";
  $("stepFeedback").style.color = "";
  if (t.panel === "library") {
    category = "All";
    $("search").value = "";
    renderLibrary();
    document
      .querySelectorAll("[data-category]")
      .forEach((b) =>
        b.classList.toggle("active", b.dataset.category === "All"),
      );
    $(t.target)?.scrollIntoView({ block: "nearest" });
  }
  focusWorkspace(t.panel);
  applyHighlights();
  if (t.panel === "properties")
    $(t.target)?.scrollIntoView({ block: "nearest" });
  runDemo();
}
function stopDemo() {
  clearTimeout(demoTimer);
  demoAnimations.forEach((a) => a.cancel());
  demoAnimations = [];
}
function runDemo() {
  stopDemo();
  if (mode !== "tutorial" || step < 0) return;
  const t = tutorials[step],
    target = $(t.target);
  if (!target) return;
  const cursor = $("demoCursor");
  cursor.hidden = false;
  const r = target.getBoundingClientRect();
  let sx = r.left + r.width * 0.5,
    sy = r.top + r.height * 0.4,
    ex = sx + 25,
    ey = sy + 5;
  if (t.event.startsWith("add")) {
    const a = $("artboard").getBoundingClientRect();
    ex = a.left + a.width * 0.48;
    ey = a.top + a.height * 0.46;
  } else if (t.event === "move") {
    const a = $("artboard").getBoundingClientRect();
    ex = a.left + 290 * scale;
    ey = a.top + 345 * scale;
  } else if (t.event === "size" || t.event === "rotate") {
    sx = r.left + r.width * 0.4;
    sy = r.top + 45;
    ex = sx + (t.event === "size" ? 60 : -35);
    ey = sy;
  } else {
    const b = $("front").getBoundingClientRect();
    sx = b.left + b.width / 2;
    sy = b.top + b.height / 2;
    ex = sx;
    ey = sy + 7;
  }
  cursor.style.left = "0";
  cursor.style.top = "0";
  const animation = cursor.animate(
    [
      { transform: `translate(${sx}px,${sy}px)`, opacity: 0, offset: 0 },
      { transform: `translate(${sx}px,${sy}px)`, opacity: 1, offset: 0.16 },
      { transform: `translate(${ex}px,${ey}px)`, opacity: 1, offset: 0.65 },
      { transform: `translate(${ex}px,${ey}px)`, opacity: 0, offset: 0.94 },
    ],
    { duration: 3000, iterations: Infinity, easing: "ease-in-out" },
  );
  demoAnimations.push(animation);
}
$("replayDemo").onclick = runDemo;
window.addEventListener("resize", () => {
  resizeCanvas();
  if (mode === "tutorial") runDemo();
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
  render();
  focusWorkspace("canvasArea");
  for (let i = 0; i < 25; i++) {
    const p = document.createElement("span");
    p.className = "confetti";
    p.style.left = Math.random() * 100 + "vw";
    p.style.background = ["#c6d2b5", "#e3b7b6", "#e4d7aa"][i % 3];
    p.style.setProperty("--dx", Math.random() * 250 - 125 + "px");
    p.style.animationDelay = Math.random() * 0.7 + "s";
    document.body.append(p);
    setTimeout(() => p.remove(), 4200);
  }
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

// Gift checkout is entirely browser-local. Only a fixed, public map query is sent
// to OpenStreetMap's Overpass endpoint; form fields never enter a network request.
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
  if (!items.some((n) => n.id !== 0))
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
  const stemCount = items.filter((n) => n.id !== 0).length;
  $("giftStemCount").textContent =
    `${stemCount} ${stemCount === 1 ? "stem" : "stems"}${items.some((n) => n.id === 0) ? " · Ceramic vase" : " · Your original arrangement"}`;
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
