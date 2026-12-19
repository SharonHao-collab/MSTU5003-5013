"use strict";
const BOTANICAL_CATALOG = [
  {
    "id": 100,
    "name": "Clover Leaf",
    "category": "Foliage",
    "role": "Foliage",
    "kind": "botanical",
    "src": "botanicals/vegetation_clover_02.png",
    "h": 210,
    "aspect": 0.7581227436823105,
    "source": "para",
    "exportScript": "botanicals/embedded-export-100.js"
  },
  {
    "id": 103,
    "name": "Fern · Upright Frond",
    "category": "Foliage",
    "role": "Foliage",
    "kind": "botanical",
    "src": "botanicals/vegetation_fern_01.png",
    "h": 360,
    "aspect": 0.6666666666666666,
    "source": "para",
    "exportScript": "botanicals/embedded-export-103.js"
  },
  {
    "id": 104,
    "name": "Fern · Open Frond",
    "category": "Foliage",
    "role": "Foliage",
    "kind": "botanical",
    "src": "botanicals/vegetation_fern_08.png",
    "h": 330,
    "aspect": 0.6666666666666666,
    "source": "para",
    "exportScript": "botanicals/embedded-export-104.js"
  },
  {
    "id": 105,
    "name": "Dandelion Leaf",
    "category": "Foliage",
    "role": "Foliage",
    "kind": "botanical",
    "src": "botanicals/vegetation_leaf_dandelion_03.png",
    "h": 330,
    "aspect": 0.2944312796208531,
    "source": "para",
    "exportScript": "botanicals/embedded-export-105.js"
  },
  {
    "id": 108,
    "name": "Five-leaf Sprig",
    "category": "Foliage",
    "role": "Foliage",
    "kind": "botanical",
    "src": "botanicals/vegetation_smallplant_03.png",
    "h": 270,
    "aspect": 0.5991763898421414,
    "source": "para",
    "exportScript": "botanicals/embedded-export-108.js"
  },
  {
    "id": 109,
    "name": "Compound Leaf Sprig",
    "category": "Foliage",
    "role": "Foliage",
    "kind": "botanical",
    "src": "botanicals/vegetation_smallplant_21.png",
    "h": 280,
    "aspect": 0.8362797847809378,
    "source": "para",
    "exportScript": "botanicals/embedded-export-109.js"
  },
  {
    "id": 114,
    "name": "Fine Leafy Branch",
    "category": "Branches",
    "role": "Branches",
    "kind": "botanical",
    "src": "botanicals/vegetation_tree_branch_10.png",
    "h": 390,
    "aspect": 0.6666666666666666,
    "source": "para",
    "exportScript": "botanicals/embedded-export-114.js"
  },
  {
    "id": 115,
    "name": "Two-tone Leafy Branch",
    "category": "Branches",
    "role": "Branches",
    "kind": "botanical",
    "src": "botanicals/vegetation_tree_branch_14.png",
    "h": 380,
    "aspect": 0.5484739676840216,
    "source": "para",
    "exportScript": "botanicals/embedded-export-115.js"
  },
  {
    "id": 116,
    "name": "Upright Leafy Branch",
    "category": "Branches",
    "role": "Branches",
    "kind": "botanical",
    "src": "botanicals/vegetation_tree_branch_16b.png",
    "h": 410,
    "aspect": 0.4122479462285287,
    "source": "para",
    "exportScript": "botanicals/embedded-export-116.js"
  },
  {
    "id": 117,
    "name": "Broad-leaf Branch",
    "category": "Branches",
    "role": "Branches",
    "kind": "botanical",
    "src": "botanicals/vegetation_tree_branch_17.png",
    "h": 350,
    "aspect": 0.5739169271996427,
    "source": "para",
    "exportScript": "botanicals/embedded-export-117.js"
  },
  {
    "id": 118,
    "name": "Slender Leafy Branch",
    "category": "Branches",
    "role": "Branches",
    "kind": "botanical",
    "src": "botanicals/vegetation_tree_branch_25.png",
    "h": 410,
    "aspect": 0.2608695652173913,
    "source": "para",
    "exportScript": "botanicals/embedded-export-118.js"
  },
  {
    "id": 119,
    "name": "Serrated Leafy Branch",
    "category": "Branches",
    "role": "Branches",
    "kind": "botanical",
    "src": "botanicals/vegetation_tree_branch_30.png",
    "h": 390,
    "aspect": 0.4379310344827586,
    "source": "para",
    "exportScript": "botanicals/embedded-export-119.js"
  },
  {
    "id": 130,
    "name": "White Calla Lily · Upright",
    "category": "Focal",
    "role": "Focal",
    "kind": "botanical",
    "src": "botanicals/zantedeschia-aethiopica-002-png",
    "h": 360,
    "aspect": 0.6140069500133654,
    "source": "commons",
    "exportScript": "botanicals/embedded-export-130.js"
  },
  {
    "id": 131,
    "name": "Violet Clematis · Leafy Stem",
    "category": "Secondary",
    "role": "Secondary",
    "kind": "botanical",
    "src": "botanicals/clematis20090812-510-png",
    "h": 280,
    "aspect": 0.7866344605475041,
    "source": "commons",
    "exportScript": "botanicals/embedded-export-131.js"
  },
  {
    "id": 132,
    "name": "Snowdrop · Arching Stem",
    "category": "Secondary",
    "role": "Secondary",
    "kind": "botanical",
    "src": "botanicals/kleines-schneegl-cken-png",
    "h": 250,
    "aspect": 0.9450431034482759,
    "source": "commons",
    "exportScript": "botanicals/embedded-export-132.js"
  },
  {
    "id": 1001,
    "name": "Stone Suiban",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1001.svg",
    "h": 125,
    "aspect": 1.1538461538461537,
    "style": "ikebana",
    "exportScript": "botanicals/embedded-export-1001.js",
    "colorBase": "#777970",
    "colorKeys": [
      "#777970"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.49
    ]
  },
  {
    "id": 1002,
    "name": "Rough Clay Bowl",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1002.svg",
    "h": 155,
    "aspect": 1.1538461538461537,
    "style": "ikebana",
    "exportScript": "botanicals/embedded-export-1002.js",
    "colorBase": "#867a68",
    "colorKeys": [
      "#867a68"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.23
    ]
  },
  {
    "id": 1003,
    "name": "Asymmetric Stone Vessel",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1003.svg",
    "h": 195,
    "aspect": 1.1538461538461537,
    "style": "ikebana",
    "exportScript": "botanicals/embedded-export-1003.js",
    "colorBase": "#777871",
    "colorKeys": [
      "#777871"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.47,
      0.205
    ]
  },
  {
    "id": 1004,
    "name": "Clear Glass Vase",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1004.svg",
    "h": 205,
    "aspect": 1.1538461538461537,
    "style": "korean",
    "exportScript": "botanicals/embedded-export-1004.js",
    "colorBase": "#c5d1cc",
    "colorKeys": [
      "#c5d1cc"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.09615384615384616
    ]
  },
  {
    "id": 1005,
    "name": "Cream Ceramic Vase",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1005.svg",
    "h": 200,
    "aspect": 1.1538461538461537,
    "style": "korean",
    "exportScript": "botanicals/embedded-export-1005.js",
    "colorBase": "#e7e0d2",
    "colorKeys": [
      "#e7e0d2"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.13076923076923078
    ]
  },
  {
    "id": 1006,
    "name": "Vintage Ceramic Urn",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1006.svg",
    "h": 200,
    "aspect": 1.1538461538461537,
    "style": "french",
    "exportScript": "botanicals/embedded-export-1006.js",
    "colorBase": "#b6a995",
    "colorKeys": [
      "#b6a995"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.21153846153846154
    ]
  },
  {
    "id": 1007,
    "name": "Classic Fluted Glass",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1007.svg",
    "h": 215,
    "aspect": 1.1538461538461537,
    "style": "french",
    "exportScript": "botanicals/embedded-export-1007.js",
    "colorBase": "#c4c6b8",
    "colorKeys": [
      "#c4c6b8"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.1346153846153846
    ]
  },
  {
    "id": 1008,
    "name": "Wide-mouth Garden Urn",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1008.svg",
    "h": 185,
    "aspect": 1.1538461538461537,
    "style": "english",
    "exportScript": "botanicals/embedded-export-1008.js",
    "colorBase": "#cfc7b5",
    "colorKeys": [
      "#cfc7b5"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.20576923076923076
    ]
  },
  {
    "id": 1009,
    "name": "Woven Garden Basket",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1009.svg",
    "h": 170,
    "aspect": 1.1538461538461537,
    "style": "english",
    "exportScript": "botanicals/embedded-export-1009.js",
    "colorBase": "#ad8f65",
    "colorKeys": [
      "#ad8f65"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.34615384615384615
    ]
  },
  {
    "id": 1010,
    "name": "Garden Flower Box",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1010.svg",
    "h": 175,
    "aspect": 1.1538461538461537,
    "style": "english",
    "exportScript": "botanicals/embedded-export-1010.js",
    "colorBase": "#9a9f8d",
    "colorKeys": [
      "#9a9f8d"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.23076923076923078
    ]
  },
  {
    "id": 1011,
    "name": "Sculptural Ceramic Vessel",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1011.svg",
    "h": 210,
    "aspect": 1.1538461538461537,
    "style": "modern",
    "exportScript": "botanicals/embedded-export-1011.js",
    "colorBase": "#43453f",
    "colorKeys": [
      "#43453f"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.445,
      0.11538461538461539
    ]
  },
  {
    "id": 1012,
    "name": "Geometric Glass Vessel",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1012.svg",
    "h": 220,
    "aspect": 1.1538461538461537,
    "style": "modern",
    "exportScript": "botanicals/embedded-export-1012.js",
    "colorBase": "#aab6b4",
    "colorKeys": [
      "#aab6b4"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.15
    ]
  },
  {
    "id": 1013,
    "name": "Brushed Metal Vessel",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1013.svg",
    "h": 210,
    "aspect": 1.1538461538461537,
    "style": "modern",
    "exportScript": "botanicals/embedded-export-1013.js",
    "colorBase": "#9a9d98",
    "colorKeys": [
      "#9a9d98"
    ],
    "designFamily": "Studio classics",
    "opening": [
      0.5,
      0.12307692307692308
    ]
  },
  {
    "id": 2001,
    "name": "Ivory Layered Paper",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2001.svg",
    "h": 350,
    "aspect": 1.1538461538461537,
    "style": "korean",
    "ribbon": false,
    "exportScript": "botanicals/embedded-export-2001.js",
    "colorBase": "#e8e2d9",
    "colorKeys": [
      "#e8e2d9",
      "#f4efea"
    ],
    "designFamily": "Studio classics"
  },
  {
    "id": 2002,
    "name": "Blush Tissue Layers",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2002.svg",
    "h": 350,
    "aspect": 1.1538461538461537,
    "style": "korean",
    "ribbon": false,
    "exportScript": "botanicals/embedded-export-2002.js",
    "colorBase": "#ddc5c1",
    "colorKeys": [
      "#ddc5c1",
      "#efe0db"
    ],
    "designFamily": "Studio classics"
  },
  {
    "id": 2003,
    "name": "Soft Silk Ribbon",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2003.svg",
    "h": 110,
    "aspect": 1.1538461538461537,
    "style": "korean",
    "ribbon": true,
    "exportScript": "botanicals/embedded-export-2003.js",
    "colorBase": "#cbb9b0",
    "colorKeys": [
      "#cbb9b0",
      "#eee4db"
    ],
    "designFamily": "Studio classics"
  },
  {
    "id": 2004,
    "name": "French Kraft Wrap",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2004.svg",
    "h": 350,
    "aspect": 1.1538461538461537,
    "style": "french",
    "ribbon": false,
    "exportScript": "botanicals/embedded-export-2004.js",
    "colorBase": "#b6a18b",
    "colorKeys": [
      "#b6a18b",
      "#d4c1a9"
    ],
    "designFamily": "Studio classics"
  },
  {
    "id": 2005,
    "name": "Linen Ribbon",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2005.svg",
    "h": 110,
    "aspect": 1.1538461538461537,
    "style": "french",
    "ribbon": true,
    "exportScript": "botanicals/embedded-export-2005.js",
    "colorBase": "#b6b2a3",
    "colorKeys": [
      "#b6b2a3",
      "#ded8c8"
    ],
    "designFamily": "Studio classics"
  },
  {
    "id": 2006,
    "name": "Garden Tissue Wrap",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2006.svg",
    "h": 350,
    "aspect": 1.1538461538461537,
    "style": "english",
    "ribbon": false,
    "exportScript": "botanicals/embedded-export-2006.js",
    "colorBase": "#a2aa98",
    "colorKeys": [
      "#a2aa98",
      "#d5d9c9"
    ],
    "designFamily": "Studio classics"
  },
  {
    "id": 2007,
    "name": "Ivory Garden Ribbon",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2007.svg",
    "h": 110,
    "aspect": 1.1538461538461537,
    "style": "english",
    "ribbon": true,
    "exportScript": "botanicals/embedded-export-2007.js",
    "colorBase": "#cfccb9",
    "colorKeys": [
      "#cfccb9",
      "#e8e3d4"
    ],
    "designFamily": "Studio classics"
  },
  {
    "id": 2008,
    "name": "Charcoal Architectural Wrap",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2008.svg",
    "h": 350,
    "aspect": 1.1538461538461537,
    "style": "modern",
    "ribbon": false,
    "exportScript": "botanicals/embedded-export-2008.js",
    "colorBase": "#393b37",
    "colorKeys": [
      "#393b37",
      "#71756c"
    ],
    "designFamily": "Studio classics"
  },
  {
    "id": 2009,
    "name": "Ivory Minimal Wrap",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2009.svg",
    "h": 350,
    "aspect": 1.1538461538461537,
    "style": "modern",
    "ribbon": false,
    "exportScript": "botanicals/embedded-export-2009.js",
    "colorBase": "#dedbd0",
    "colorKeys": [
      "#dedbd0",
      "#f0ece2"
    ],
    "designFamily": "Studio classics"
  },
  {
    "id": 2010,
    "name": "Charcoal Ribbon",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2010.svg",
    "h": 110,
    "aspect": 1.1538461538461537,
    "style": "modern",
    "ribbon": true,
    "exportScript": "botanicals/embedded-export-2010.js",
    "colorBase": "#3f423d",
    "colorKeys": [
      "#3f423d",
      "#75796f"
    ],
    "designFamily": "Studio classics"
  },
  {
    "id": 1101,
    "name": "Blue-and-white Meiping",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1101.svg",
    "h": 225,
    "aspect": 0.9375,
    "designFamily": "Chinese",
    "tags": [
      "中国风",
      "中式"
    ],
    "colorBase": "#e5e8e1",
    "colorKeys": [
      "#e5e8e1"
    ],
    "exportScript": "botanicals/embedded-export-1101.js",
    "opening": [
      0.5,
      0.096
    ]
  },
  {
    "id": 1102,
    "name": "Celadon Yuhuchun",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1102.svg",
    "h": 230,
    "aspect": 0.9375,
    "designFamily": "Chinese",
    "tags": [
      "中国风",
      "中式"
    ],
    "colorBase": "#a6bdac",
    "colorKeys": [
      "#a6bdac"
    ],
    "exportScript": "botanicals/embedded-export-1102.js",
    "opening": [
      0.5,
      0.084
    ]
  },
  {
    "id": 1103,
    "name": "Crackle Moon Flask",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1103.svg",
    "h": 218,
    "aspect": 0.9375,
    "designFamily": "Chinese",
    "tags": [
      "中国风",
      "中式"
    ],
    "colorBase": "#ddd5bf",
    "colorKeys": [
      "#ddd5bf"
    ],
    "exportScript": "botanicals/embedded-export-1103.js",
    "opening": [
      0.5,
      0.075
    ]
  },
  {
    "id": 1104,
    "name": "Oxblood Gu Vase",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1104.svg",
    "h": 230,
    "aspect": 0.9375,
    "designFamily": "Chinese",
    "tags": [
      "中国风",
      "中式"
    ],
    "colorBase": "#793d39",
    "colorKeys": [
      "#793d39"
    ],
    "exportScript": "botanicals/embedded-export-1104.js",
    "opening": [
      0.5,
      0.103
    ]
  },
  {
    "id": 1105,
    "name": "Shino Tea Bowl",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1105.svg",
    "h": 160,
    "aspect": 0.9375,
    "designFamily": "Japanese",
    "tags": [
      "日本风",
      "日式"
    ],
    "colorBase": "#d8c9ad",
    "colorKeys": [
      "#d8c9ad"
    ],
    "exportScript": "botanicals/embedded-export-1105.js",
    "opening": [
      0.5,
      0.415
    ]
  },
  {
    "id": 1106,
    "name": "Bizen Earthen Cylinder",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1106.svg",
    "h": 220,
    "aspect": 0.9375,
    "designFamily": "Japanese",
    "tags": [
      "日本风",
      "日式"
    ],
    "colorBase": "#7f5140",
    "colorKeys": [
      "#7f5140"
    ],
    "exportScript": "botanicals/embedded-export-1106.js",
    "opening": [
      0.5,
      0.118
    ]
  },
  {
    "id": 1107,
    "name": "Crescent Suiban",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1107.svg",
    "h": 135,
    "aspect": 0.9375,
    "designFamily": "Japanese",
    "tags": [
      "日本风",
      "日式"
    ],
    "colorBase": "#41453e",
    "colorKeys": [
      "#41453e"
    ],
    "exportScript": "botanicals/embedded-export-1107.js",
    "opening": [
      0.5,
      0.645
    ]
  },
  {
    "id": 1108,
    "name": "Bamboo Tube Vessel",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1108.svg",
    "h": 240,
    "aspect": 0.9375,
    "designFamily": "Japanese",
    "tags": [
      "日本风",
      "日式"
    ],
    "colorBase": "#a99c6a",
    "colorKeys": [
      "#a99c6a"
    ],
    "exportScript": "botanicals/embedded-export-1108.js",
    "opening": [
      0.5,
      0.07
    ]
  },
  {
    "id": 1109,
    "name": "Blush Scalloped Vase",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1109.svg",
    "h": 200,
    "aspect": 0.9375,
    "designFamily": "Cute",
    "tags": [
      "可爱"
    ],
    "colorBase": "#d6a9aa",
    "colorKeys": [
      "#d6a9aa"
    ],
    "exportScript": "botanicals/embedded-export-1109.js",
    "opening": [
      0.5,
      0.163
    ]
  },
  {
    "id": 1110,
    "name": "Butter Yellow Pitcher",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1110.svg",
    "h": 195,
    "aspect": 0.9375,
    "designFamily": "Cute",
    "tags": [
      "可爱"
    ],
    "colorBase": "#dec98c",
    "colorKeys": [
      "#dec98c"
    ],
    "exportScript": "botanicals/embedded-export-1110.js",
    "opening": [
      0.46,
      0.19
    ]
  },
  {
    "id": 1111,
    "name": "Pearl Bud Vase",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1111.svg",
    "h": 160,
    "aspect": 0.9375,
    "designFamily": "Cute",
    "tags": [
      "可爱"
    ],
    "colorBase": "#e8dfcd",
    "colorKeys": [
      "#e8dfcd"
    ],
    "exportScript": "botanicals/embedded-export-1111.js",
    "opening": [
      0.5,
      0.197
    ]
  },
  {
    "id": 1112,
    "name": "Smoked Ribbed Glass",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1112.svg",
    "h": 225,
    "aspect": 0.9375,
    "designFamily": "Elegant",
    "tags": [
      "优雅"
    ],
    "colorBase": "#a1ada7",
    "colorKeys": [
      "#a1ada7"
    ],
    "exportScript": "botanicals/embedded-export-1112.js",
    "opening": [
      0.5,
      0.09
    ]
  },
  {
    "id": 1113,
    "name": "Ivory Pedestal Urn",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1113.svg",
    "h": 185,
    "aspect": 0.9375,
    "designFamily": "Elegant",
    "tags": [
      "优雅"
    ],
    "colorBase": "#ded6c3",
    "colorKeys": [
      "#ded6c3"
    ],
    "exportScript": "botanicals/embedded-export-1113.js",
    "opening": [
      0.5,
      0.31
    ]
  },
  {
    "id": 1114,
    "name": "Country Stoneware Jug",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1114.svg",
    "h": 205,
    "aspect": 0.9375,
    "designFamily": "Pastoral",
    "tags": [
      "田园"
    ],
    "colorBase": "#b8aa8c",
    "colorKeys": [
      "#b8aa8c"
    ],
    "exportScript": "botanicals/embedded-export-1114.js",
    "opening": [
      0.47,
      0.134
    ]
  },
  {
    "id": 1115,
    "name": "Willow Harvest Basket",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1115.svg",
    "h": 180,
    "aspect": 0.9375,
    "designFamily": "Pastoral",
    "tags": [
      "田园"
    ],
    "colorBase": "#b99e71",
    "colorKeys": [
      "#b99e71"
    ],
    "exportScript": "botanicals/embedded-export-1115.js",
    "opening": [
      0.5,
      0.49
    ]
  },
  {
    "id": 1116,
    "name": "Terracotta Garden Pot",
    "category": "Bases",
    "role": "Bases",
    "kind": "base",
    "src": "arrangement-assets/base-1116.svg",
    "h": 175,
    "aspect": 0.9375,
    "designFamily": "Pastoral",
    "tags": [
      "田园"
    ],
    "colorBase": "#b77e62",
    "colorKeys": [
      "#b77e62"
    ],
    "exportScript": "botanicals/embedded-export-1116.js",
    "opening": [
      0.5,
      0.3
    ]
  },
  {
    "id": 2101,
    "name": "Blush Scalloped Paper",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2101.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Cute",
    "tags": [
      "可爱"
    ],
    "colorBase": "#d9b6ba",
    "colorKeys": [
      "#d9b6ba"
    ],
    "exportScript": "botanicals/embedded-export-2101.js",
    "ribbon": false
  },
  {
    "id": 2102,
    "name": "Butter Dot Wrap",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2102.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Cute",
    "tags": [
      "可爱"
    ],
    "colorBase": "#decf9d",
    "colorKeys": [
      "#decf9d"
    ],
    "exportScript": "botanicals/embedded-export-2102.js",
    "ribbon": false
  },
  {
    "id": 2103,
    "name": "Lilac Pleated Wrap",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2103.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Cute",
    "tags": [
      "可爱"
    ],
    "colorBase": "#c2b5ca",
    "colorKeys": [
      "#c2b5ca"
    ],
    "exportScript": "botanicals/embedded-export-2103.js",
    "ribbon": false
  },
  {
    "id": 2104,
    "name": "Pink Gingham Bow",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2104.svg",
    "h": 120,
    "aspect": 0.9375,
    "designFamily": "Cute",
    "tags": [
      "可爱"
    ],
    "colorBase": "#b99191",
    "colorKeys": [
      "#b99191"
    ],
    "exportScript": "botanicals/embedded-export-2104.js",
    "ribbon": true
  },
  {
    "id": 2105,
    "name": "Ivory Fan Pleats",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2105.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Elegant",
    "tags": [
      "优雅"
    ],
    "colorBase": "#dfd8c6",
    "colorKeys": [
      "#dfd8c6"
    ],
    "exportScript": "botanicals/embedded-export-2105.js",
    "ribbon": false
  },
  {
    "id": 2106,
    "name": "Champagne Organza",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2106.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Elegant",
    "tags": [
      "优雅"
    ],
    "colorBase": "#d5c9b2",
    "colorKeys": [
      "#d5c9b2"
    ],
    "exportScript": "botanicals/embedded-export-2106.js",
    "ribbon": false
  },
  {
    "id": 2107,
    "name": "Black-and-ivory Cuff",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2107.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Elegant",
    "tags": [
      "优雅"
    ],
    "colorBase": "#45443f",
    "colorKeys": [
      "#45443f"
    ],
    "exportScript": "botanicals/embedded-export-2107.js",
    "ribbon": false
  },
  {
    "id": 2108,
    "name": "Long Satin Bow",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2108.svg",
    "h": 120,
    "aspect": 0.9375,
    "designFamily": "Elegant",
    "tags": [
      "优雅"
    ],
    "colorBase": "#c7bca4",
    "colorKeys": [
      "#c7bca4"
    ],
    "exportScript": "botanicals/embedded-export-2108.js",
    "ribbon": true
  },
  {
    "id": 2109,
    "name": "Sage Kraft Cone",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2109.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Pastoral",
    "tags": [
      "田园"
    ],
    "colorBase": "#a4aa8b",
    "colorKeys": [
      "#a4aa8b"
    ],
    "exportScript": "botanicals/embedded-export-2109.js",
    "ribbon": false
  },
  {
    "id": 2110,
    "name": "Natural Linen Wrap",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2110.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Pastoral",
    "tags": [
      "田园"
    ],
    "colorBase": "#c3b296",
    "colorKeys": [
      "#c3b296"
    ],
    "exportScript": "botanicals/embedded-export-2110.js",
    "ribbon": false
  },
  {
    "id": 2111,
    "name": "Meadow Print Paper",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2111.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Pastoral",
    "tags": [
      "田园"
    ],
    "colorBase": "#d5ceba",
    "colorKeys": [
      "#d5ceba"
    ],
    "exportScript": "botanicals/embedded-export-2111.js",
    "ribbon": false
  },
  {
    "id": 2112,
    "name": "Raffia Tie",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2112.svg",
    "h": 115,
    "aspect": 0.9375,
    "designFamily": "Pastoral",
    "tags": [
      "田园"
    ],
    "colorBase": "#b69e73",
    "colorKeys": [
      "#b69e73"
    ],
    "exportScript": "botanicals/embedded-export-2112.js",
    "ribbon": true
  },
  {
    "id": 2113,
    "name": "Ink Bamboo Rice Paper",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2113.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Chinese",
    "tags": [
      "中国风",
      "中式"
    ],
    "colorBase": "#e4ddc8",
    "colorKeys": [
      "#e4ddc8"
    ],
    "exportScript": "botanicals/embedded-export-2113.js",
    "ribbon": false
  },
  {
    "id": 2114,
    "name": "Celadon Border Paper",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2114.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Chinese",
    "tags": [
      "中国风",
      "中式"
    ],
    "colorBase": "#b5c4b6",
    "colorKeys": [
      "#b5c4b6"
    ],
    "exportScript": "botanicals/embedded-export-2114.js",
    "ribbon": false
  },
  {
    "id": 2115,
    "name": "Vermilion Silk Tie",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2115.svg",
    "h": 120,
    "aspect": 0.9375,
    "designFamily": "Chinese",
    "tags": [
      "中国风",
      "中式"
    ],
    "colorBase": "#a65b50",
    "colorKeys": [
      "#a65b50"
    ],
    "exportScript": "botanicals/embedded-export-2115.js",
    "ribbon": true
  },
  {
    "id": 2116,
    "name": "Folded Washi Paper",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2116.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Japanese",
    "tags": [
      "日本风",
      "日式"
    ],
    "colorBase": "#d4c9b0",
    "colorKeys": [
      "#d4c9b0"
    ],
    "exportScript": "botanicals/embedded-export-2116.js",
    "ribbon": false
  },
  {
    "id": 2117,
    "name": "Indigo Sashiko Wrap",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2117.svg",
    "h": 350,
    "aspect": 0.9375,
    "designFamily": "Japanese",
    "tags": [
      "日本风",
      "日式"
    ],
    "colorBase": "#495c71",
    "colorKeys": [
      "#495c71"
    ],
    "exportScript": "botanicals/embedded-export-2117.js",
    "ribbon": false
  },
  {
    "id": 2118,
    "name": "Mizuhiki Cord Tie",
    "category": "Wrapping",
    "role": "Wrapping",
    "kind": "wrapping",
    "src": "arrangement-assets/wrap-2118.svg",
    "h": 115,
    "aspect": 0.9375,
    "designFamily": "Japanese",
    "tags": [
      "日本风",
      "日式"
    ],
    "colorBase": "#a57267",
    "colorKeys": [
      "#a57267"
    ],
    "exportScript": "botanicals/embedded-export-2118.js",
    "ribbon": true
  }
];
