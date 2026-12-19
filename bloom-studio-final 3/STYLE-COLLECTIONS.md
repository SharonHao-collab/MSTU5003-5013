# Style collections and guided learning

The homepage and existing arranging interactions are retained. `style-collections.js` is the single source for recommendation roles, colors, vessel and wrapping choices, placement targets, scale ranges, and teaching explanations. Stable asset IDs in `botanical-catalog.js` are stored in saved scenes; do not reuse an ID for another photograph.

## Current photographic collection

45 botanicals are available: 30 pre-existing botanical assets plus 15 newly sourced transparent photographic cutouts. Each new photograph is an independent, inspected image; no recolored clones or renamed substitutes are included. New vessels and wrapping are native SVG objects, kept distinct from the photographic botanical collection.

| Collection | Recommended botanicals | Bases | Wrapping objects |
|---|---:|---:|---:|
| Japanese Ikebana | 18 | 3 | 0 |
| Korean Floral Design | 17 | 2 | 3 |
| French Floral Design | 18 | 2 | 2 |
| English Garden Style | 19 | 3 | 2 |
| Contemporary Floral Design | 18 | 3 | 3 |

## Photographs still to source

The owner chose verified open-licence photographs and explicit coverage gaps. Missing species are not selectable mock assets. Each collection displays this same gap list under “Collection coverage”.

### Japanese Ikebana

Iris, Camellia, Magnolia, Cherry Blossom, Pine Branch, Willow Branch, Flowering Quince, Bamboo, Dried Branches.

### Korean Floral Design

Tulip, Ranunculus, Lisianthus, Sweet Pea, Freesia, Butterfly Ranunculus, Cosmos, Queen Anne’s Lace, Astilbe, Spray Rose.

### French Floral Design

Garden Rose, Peony, Dahlia, Anemone, Cosmos, Scabiosa, Hellebore, Jasmine Vine, Olive Branch, Eucalyptus, Chocolate Cosmos.

### English Garden Style

English Garden Rose, Peony, Dahlia, Foxglove, Snapdragon, Lavender, Sweet William, Aster, Ivy.

### Contemporary Floral Design

King Protea, Cymbidium, Amaranthus, Allium, Curly Willow, Pampas Grass, Palm Leaf, Ornamental Grass.

## Image provenance and export

- `botanicals/sources.json` records source, author, licence and original image status.
- `botanicals/CREDITS.html` is linked from About the studio.
- New source photos retain their original bytes and alpha channels.
- The `embedded-export-*.js` copies are loaded only for images actually used in an export, including when local files have an opaque origin.
- PNG export includes deduplicated photographic attribution in an iTXt metadata chunk. Image pixels are not changed by the metadata step.

## Interaction and lesson flow

Single click preserves card focus and reveals collection details. Desktop double click, Enter, and Start with this style call the same entry function. The style ID is retained in browser storage, scene snapshots, and bouquet saves. Mobile uses single click and the explicit button.

The eight stages are style selection, arrangement base, focal flowers, position, scale, secondary flowers and foliage, layers, and composition review. The editor supplies the final seven stages. Any available botanical can serve as the focal choice; suggested pairings are guidance. The full library is always reachable with View All Botanicals. Wrapping is optional during final review; Ikebana intentionally has no wrapping recommendation.

## Validation

Run from the project directory:

```sh
node tests/style-system.test.cjs
node tests/png-credits.test.cjs
```

Browser validation covered all five collections, single selection, double click, button and keyboard entry, desktop and mobile teaching controls, two complete guided lessons, all 15 new photographs through scaling and rotation, dragging and layers, all 38 new objects through saving/reloading and PNG export, and absence of console errors.

## Tutorial presentation

The original floating tutorial card, automatic animated demo cursor, and active-step spotlight are retained. The requested eight-stage, style-specific curriculum is unchanged. The guide does not reserve a bottom dock or shrink the desktop canvas.
