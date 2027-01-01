# Ceci’s library

A public, searchable library of things Ceci made to understand something. It is for finding them again first, and for other people second.

## Adding something

1. Decide where it lives.
   - One page to read: `artefacts/<name>.html`. One page to use: `tools/<name>/index.html`.
   - Has chapters or lessons: its own repo and page. Never merge a course into this repo.
2. Add one entry to `ITEMS` in `library.js`. The fields are explained at the top of that file.
3. Draw its cover: add a function to `ART` in `covers.js` (rules below).
4. Run `node check.mjs` and fix what it reports.
5. Look at the library in a browser at desktop and phone width.

It isn’t finished until it has an entry. Don’t hand-write cards in HTML.

## Entry rules

- `takeaway` is the one thing to remember, in plain words, under 100 characters. Not a feature list.
- Check every fact against the page itself (lesson counts, sizes, language).
- Put words Ceci might search for in `find`, in English and Chinese.
- Use an existing shelf. Suggest a new one only when three or more items would sit on it.
- If investing content dates quickly, say “Snapshot” in `size`.

## Cover rules

Same object, different art. Full version in `DESIGN.md`.

- Never change cover size, lettering, title position or the three shapes (`course`, `guide`, `play`).
- Draw something from the subject itself, in flat shapes, below y=170 of the 300 x 400 canvas.
- One background, one lettering colour, one accent. Don’t repeat a neighbour’s colour.

## Don’t

- Don’t use dark themes, near-black backgrounds or automatic dark mode. Ceci dislikes them.
- Don’t add a framework, build step, login or database.
- Don’t change or remove existing addresses, including `artefacts/index.html` and `learn/index.html`, which forward old links.
- This repo is public. No family details, colleagues’ names, work material or private notes.
- Don’t add a learning path or course order. This is a collection, not a curriculum.

## Files

| Path | What it is |
|------|------------|
| `library.js` | The list of everything. Usually the only file to edit. |
| `covers.js`, `site.css`, `index.html` | The covers, the look and the library page |
| `check.mjs` | Checks every entry. Run it before finishing. |
| `artefacts/`, `tools/` | Single-page guides and tools. Each is one HTML file, with no build step. |
| `learn/`, `artefacts/index.html` | Forward old addresses to the library |
| `assets/readme/` | README pictures, in the soft-ink Ceci style from the `ceci-character` skill |

Preview with `python3 -m http.server 8000`.

The README names shelves, not every item, so adding an item doesn’t mean editing it.
