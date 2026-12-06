# How to edit the website (no software needed)

You only need a web browser and a GitHub account with access to this repository. Every change
you save on GitHub goes live on the website by itself, **usually within 1 to 2 minutes**.

> **Don't worry about breaking it.** GitHub keeps every old version. If something goes wrong,
> see section 10, "Undo a mistake".

---

## 1. The basics: how to edit a file on GitHub

1. Go to this repository on github.com and sign in.
2. Click the file you want to change (for example `visit.html`). Spanish pages are inside the `es` folder.
3. Click the **pencil icon** (✏️ "Edit this file") at the top right of the file.
4. Make your change. To find text quickly, click inside the editor and press **Ctrl + F** (Windows)
   or **Cmd + F** (Mac).
5. Click the green **Commit changes…** button. In the box, write a short note such as
   "Update hours", then click **Commit changes** again.
6. Wait 1 to 2 minutes, then reload the website. If you still see the old version, reload again,
   or on a phone, close the tab and open it again.

### The one rule for editing HTML

The pages are written in HTML. Text sits **between** tags, which are the parts inside `< >`.
**Change only the words between the tags. Don't delete or change anything inside `< >`.**

```html
<p>Every March, OSCG hosts the GICD Tomato Plant Sale.</p>
   ↑ change only these words ↑
```

---

## 2. Which file is which

Each English page has a Spanish twin with the **same filename** inside the `es` folder.

| Page | English file | Spanish file |
|---|---|---|
| Home | `index.html` | `es/index.html` |
| About | `about.html` | `es/about.html` |
| What We Grow & Do | `grow.html` | `es/grow.html` |
| Get Involved | `get-involved.html` | `es/get-involved.html` |
| Support | `support.html` | `es/support.html` |
| Visit & Contact | `visit.html` | `es/visit.html` |
| Page not found | `404.html` (both languages in one file) | none |

---

## 3. Add visiting hours

The Visit page doesn't list hours yet. To add them:

1. Open `visit.html` and click the pencil.
2. Press Ctrl + F and search for `HOURS`. You'll find this line:
   ```html
   <!-- HOURS: to show visiting hours, see EDITING.md section 3 -->
   ```
3. Directly **below** that line, add this new line, with the real hours in place of the capital letters:
   ```html
   <li><strong>Hours</strong>YOUR HOURS HERE</li>
   ```
   To show more than one line, put `<br>` between lines, for example: `Line one<br>Line two`.
4. Commit the change.
5. **Do the same in `es/visit.html`.** Use this line, and write the hours in Spanish
   (for example, "sábados" for Saturdays):
   ```html
   <li><strong>Horario</strong>SU HORARIO AQUÍ</li>
   ```

To change the hours later, edit the words after `</strong>` in that same line.

---

## 4. Change any text

1. Find the page in the table in section 2, open it, and click the pencil.
2. Use Ctrl + F to find the sentence you want to change.
3. Change the words, keeping the tags as they are (see "The one rule" in section 1).
4. Commit the change.
5. **Make the same change on the matching Spanish page** (see section 5).

### Adding a new paragraph

To add a sentence or paragraph, copy an existing paragraph on the same page, from `<p>` to
`</p>`, paste it right below, and change the words.

---

## 5. Keep English and Spanish in sync

The English and Spanish pages are separate files, so **every change has to be made twice**.

- After you edit an English page, open the Spanish file with the **same name** in `es/` and make
  the same change there, in Spanish.
- The two files are built the same way, in the same order, so the matching paragraph is in the
  same spot. Searching for a number, a name, or an email address often finds it fastest.
- If you can't write the Spanish yourself, it's better to ask a Spanish-speaking volunteer than
  to use machine translation. Until then, it's OK to leave the old Spanish text, but please
  make a note of it.
- **Don't translate these names:** Our Saviour Community Garden, Pleasant Grove Food Pantry,
  North Texas Food Bank, Episcopal Church of Our Saviour, Dallas ISD.
- Every Spanish file starts with the note
  `<!-- SPANISH TEXT NEEDS REVIEW BY A NATIVE SPEAKER BEFORE LAUNCH -->`. Once a native speaker
  has reviewed a page, you can delete that line.

---

## 6. Add or replace a photo

You don't change any code to add a photo. You only upload a file with the right name.
Until a photo is added, each photo spot shows a plant drawing. The photo covers it automatically.
Leave the `images/art` folder alone. It holds those drawings.

### Step 1: Choose the right filename

Open `images/SHOT-LIST.md` and find the photo spot you want to fill, for example
`grow-hens.jpg`. Read the photo rules there: **no recognizable faces of children, and ask
permission from any adult in the photo.**

### Step 2: Shrink the photo (free, about 1 minute)

Phone photos are very large and would make the site slow for visitors on a phone.

1. Go to **https://squoosh.app** in your browser. It's free, and your photo stays on your device.
2. Drag your photo onto the page, or tap to choose it.
3. On the right side, under **Resize**, turn it on and set the **width**:
   - `1600` for `hero-garden.jpg`
   - `1200` for all the other photos
4. Under **Compress**, choose **MozJPEG** and set **Quality** to about **75**.
5. Check the file size at the bottom right. Aim for **under 300 KB**.
6. Click the **download** button (the arrow at the bottom right).
7. **Rename the downloaded file** to the exact name from the shot list, all lowercase, for
   example `grow-hens.jpg`.

### Step 3: Upload it

1. On GitHub, open the `images` folder.
2. Click **Add file → Upload files**.
3. Drag in your renamed photo.
4. Click **Commit changes**.

In 1 to 2 minutes the photo replaces the drawing on both the English and Spanish pages.
To **replace** a photo later, upload a new one with the same name. GitHub will replace the old one.

> **Still seeing the drawing?** The name must match exactly. `Grow-Hens.jpg`, `grow-hens.JPG`,
> `grow hens.jpg`, and `grow-hens.jpeg` will **not** work. It must be `grow-hens.jpg`.

### Step 4 (only if needed): Update the description

Each photo has a short description for blind visitors, the `alt="…"` text. If your photo shows
something very different from the shot list, search the page for the filename and change the
words inside `alt="…"`. Do this on both the English and Spanish pages.

---

## 7. Change the email address, phone number, or Facebook link

These appear in the **footer of all 12 pages** and on both Visit pages. Use the GitHub search box
at the top of the repository to find every file that contains the old address or number, and
change each one.

Phone numbers appear twice in each link, for example
`<a href="tel:+12145645801">214-564-5801</a>`. Change both: the part after `tel:+1` (digits only,
no dashes) and the number people see.

The **nonprofit statement** (tax deductible, EIN) is in small print at the bottom of the footer on
every page. On Spanish pages it appears in English with a Spanish translation below it. If it ever
changes, update it in all 12 files.

---

## 8. Change the menu, header, or footer

The header (menu) and footer are copied into each of the 12 page files. They're marked with
comments such as `<!-- ===== HEADER (same on every page) ===== -->`. If you change one, make
the same change in all 12 files, so each page shows the same menu and footer.

---

## 9. When the site address is final

When you know the website's final address (for example `https://ORGNAME.github.io/REPO/`):

1. In every page, near the top, there are three lines starting with `<link rel="alternate"`.
   Search engines work best when these are full addresses. For example, in `about.html`:
   ```html
   <link rel="alternate" hreflang="en" href="https://ORGNAME.github.io/REPO/about.html">
   <link rel="alternate" hreflang="es" href="https://ORGNAME.github.io/REPO/es/about.html">
   <link rel="alternate" hreflang="x-default" href="https://ORGNAME.github.io/REPO/about.html">
   ```
2. Optional: to show a picture when the site is shared on Facebook, upload `images/share-preview.jpg`
   (1200 × 630) and add this line under the other `<meta property="og:…">` lines on each page:
   ```html
   <meta property="og:image" content="https://ORGNAME.github.io/REPO/images/share-preview.jpg">
   ```
3. Put the address in `README.md`.

---

## 10. Undo a mistake

1. On the repository's main page, click the **clock icon / "Commits"** link.
2. Find your change and click it to see exactly what changed (red = removed, green = added).
3. The easiest fix is usually to open the file again, use the pencil, and put the old text back
   (copy it from the red lines).

If a page suddenly looks very wrong, a `<` or `>` was probably deleted by accident.
Compare it with the matching page in the other language. The tags should look the same.
