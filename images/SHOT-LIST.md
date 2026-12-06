# Photo shot list

The website already has a spot for every photo below. Until a photo is added, each spot
shows a **plant drawing** instead (the drawings are in `images/art/`). When you add the photo,
it covers the drawing automatically.

**To add a photo:** shrink it first (see EDITING.md, "Add or replace a photo"), then save it
into this `images` folder with **exactly** the filename in the first column: all lowercase,
with dashes, ending in `.jpg`. You don't need to change any code. The photo shows up on both
the English and Spanish pages. **Don't rename or delete anything in `images/art/`.** Those
are the drawings, and the site still uses them behind each photo.

**Which spot is which?** On the website the spots show drawings, not labels. To find a spot,
use the table below. In the page files, each spot also has its description written next to it
as `data-shot="PHOTO: …"`.

## Photo rules (please read)

1. **No identifiable faces of minors (anyone under 18).** For student or child shots, photograph
   hands, backs, or wide shots where no one can be recognized.
2. **Ask permission from any adult who can be recognized** in a photo before you post it.
3. Don't include house numbers, license plates, or anything else that identifies a private person.
4. Use your own photos, or photos the garden has permission to use.

## Sizes

- **Landscape 16:9** → at least **1600 × 900 pixels**
- **Landscape 4:3** → at least **1200 × 900 pixels**
- After resizing, each file should ideally be **under 300 KB** (under 400 KB for the home page photo).
- If the photo's shape is a little different, the site trims the edges to fit, so keep the
  important part near the center.

## Every photo slot

| # | Filename (exact) | Page(s) | What the photo should show | Orientation | Min. size |
|---|---|---|---|---|---|
| 1 | `hero-garden.jpg` | Home | Wide, bright view of the garden beds full of plants. This is the first thing visitors see. | Landscape 16:9 | 1600 × 900 |
| 2 | `home-pantry-produce.jpg` | Home | Crates or baskets of freshly picked produce ready to go to the food pantry | Landscape 4:3 | 1200 × 900 |
| 3 | `about-church-grounds.jpg` | About | The garden with the Episcopal Church of Our Saviour building in view | Landscape 4:3 | 1200 × 900 |
| 4 | `about-volunteers.jpg` | About | Adult volunteers working together in the garden (with their permission) | Landscape 4:3 | 1200 × 900 |
| 5 | `support-plant-sale.jpg` | Support | Tables of tomato plants at the March GICD Tomato Plant Sale | Landscape 4:3 | 1200 × 900 |
| 6 | `visit-entrance.jpg` | Visit & Contact | The garden entrance or sign, so visitors know what to look for | Landscape 4:3 | 1200 × 900 |

All 6 slots appear on both the English page and the matching Spanish page (`/es/`).

### Optional: Facebook share image

| Filename | Where it is used | What it should show | Size |
|---|---|---|---|
| `share-preview.jpg` | The preview picture Facebook shows when someone shares a link to the site | A bright garden photo, with nothing important near the edges | 1200 × 630 |

This one also needs a one-line code change once the site's final address is known. See
EDITING.md, "When the site address is final".

## Alt text

Each photo slot already has a written description for blind and low-vision visitors (the `alt`
text). If your photo shows something quite different from the description in the table, ask
whoever maintains the site to update the `alt="…"` text on both the English and Spanish pages
(see EDITING.md).
