"use strict";
const BOTANICAL_CREDITS = {
  "100": {
    "file": "botanicals/vegetation_clover_02.png",
    "name": "Clover Leaf",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "103": {
    "file": "botanicals/vegetation_fern_01.png",
    "name": "Fern · Upright Frond",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "104": {
    "file": "botanicals/vegetation_fern_08.png",
    "name": "Fern · Open Frond",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "105": {
    "file": "botanicals/vegetation_leaf_dandelion_03.png",
    "name": "Dandelion Leaf",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "108": {
    "file": "botanicals/vegetation_smallplant_03.png",
    "name": "Five-leaf Sprig",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "109": {
    "file": "botanicals/vegetation_smallplant_21.png",
    "name": "Compound Leaf Sprig",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "114": {
    "file": "botanicals/vegetation_tree_branch_10.png",
    "name": "Fine Leafy Branch",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "115": {
    "file": "botanicals/vegetation_tree_branch_14.png",
    "name": "Two-tone Leafy Branch",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "116": {
    "file": "botanicals/vegetation_tree_branch_16b.png",
    "name": "Upright Leafy Branch",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "117": {
    "file": "botanicals/vegetation_tree_branch_17.png",
    "name": "Broad-leaf Branch",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "118": {
    "file": "botanicals/vegetation_tree_branch_25.png",
    "name": "Slender Leafy Branch",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "119": {
    "file": "botanicals/vegetation_tree_branch_30.png",
    "name": "Serrated Leafy Branch",
    "author": "para / paramecij",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://opengameart.org/content/paramecijs-vegetation-base-texture-pack",
    "changes": "None"
  },
  "130": {
    "file": "botanicals/zantedeschia-aethiopica-002-png",
    "name": "White Calla Lily · Upright",
    "author": "Amada44",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Zantedeschia_aethiopica_002.png",
    "changes": "None"
  },
  "131": {
    "file": "botanicals/clematis20090812-510-png",
    "name": "Violet Clematis · Leafy Stem",
    "author": "Clematis20090812_510.jpg: Bff\nderivative work: Bff",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Clematis20090812_510.png",
    "changes": "None"
  },
  "132": {
    "file": "botanicals/kleines-schneegl-cken-png",
    "name": "Snowdrop · Arching Stem",
    "author": "User:aka",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
    "source": "https://commons.wikimedia.org/wiki/File:Kleines_Schneegl%C3%B6cken.png",
    "changes": "None"
  }
};

// Preserve attribution in PNG metadata without adding text to the composition.
async function withBotanicalCredits(blob, scene) {
  const used = [...new Set(scene.map(n=>n.id))].map(id=>BOTANICAL_CREDITS[id]).filter(Boolean);
  if (!used.length || !blob) return blob;
  const text = used.map(c=>`${c.name} — ${c.author}; ${c.license}; ${c.licenseUrl}; ${c.source}; original cutout unmodified, composition placement/scale/rotation may differ.`).join("\n");
  const encoder = new TextEncoder();
  const payload = encoder.encode("Attribution\0\0\0\0\0"+text);
  const chunk = new Uint8Array(payload.length+12);
  const view = new DataView(chunk.buffer);
  view.setUint32(0,payload.length);
  chunk.set(encoder.encode("iTXt"),4); chunk.set(payload,8);
  let crc=0xffffffff;
  for (let i=4;i<chunk.length-4;i++) {crc^=chunk[i];for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
  view.setUint32(chunk.length-4,(crc^0xffffffff)>>>0);
  const png=new Uint8Array(await blob.arrayBuffer());
  return new Blob([png.subarray(0,png.length-12),chunk,png.subarray(png.length-12)],{type:"image/png"});
}
