# Ceci’s library

A public, searchable library of things Ceci made to understand something. It is for finding them again first, and for other people second.

## Adding something

1. Decide where it lives.
   - One page to read: `artefacts/<name>.html`. One page to use: `tools/<name>/index.html`.
   - Has chapters or lessons: its own repo and page. Never merge a course into this repo.
2. Add one entry to `ITEMS` in `library.js`. The fields are explained at the top of that file.
3. Draw its poster: add a function to `P` in `posters/draw.html`, named after the item’s `id`, then run `node posters/make.mjs <id>`. Start from the example in `DESIGN.md`.
   - First time only: `npm install --no-save puppeteer-core`. It also needs Google Chrome, and ffmpeg for the moving version.
   - Look at the new poster beside its neighbours, large and at 96 pixels wide, before keeping it.
4. Run `node check.mjs` and fix what it reports.
5. Look at the library in a browser at desktop and phone width: the ring, the opened poster and the list.

It isn’t finished until it has an entry. Don’t hand-write cards in HTML.

## Entry rules

- `takeaway` is the one thing to remember, in plain words, under 100 characters. Not a feature list.
- Check every fact against the page itself (lesson counts, sizes, language).
- `word` finishes the sentence “I wanted to understand ..., so I built it.” Keep it to 14 characters.
- Put words Ceci might search for in `find`, in English and Chinese.
- Use an existing shelf. Suggest a new one only when three or more items would sit on it. A new shelf also needs a column in `.tabs` in `site.css`, which is set for five.
- If investing content dates quickly, say “Snapshot” in `size`.

## Font rules

- Title font follows the subject: Familjen Grotesk for data and technical (the default), Newsreader for money, policy and ideas. Hand lettering only for personal or playful pages. The motion gallery uses Public Sans.
- Text is Nunito Sans. JetBrains Mono is for real code only.
- Never use the fonts listed under “Don’t use” in `DESIGN.md`. `check.mjs` fails on them.

## Poster rules

Every item has its own poster, used in the turning carousel and in the list. Full version in `DESIGN.md`.

- Draw the subject itself: a map for maps, a cube for the cube. One big, simple idea that still reads at 96 pixels wide.
- Use the colours named at the top of `posters/draw.html`. No purple, no neon, and nothing cartoonish.
- Titles are Libre Caslon Display, with the second line in Libre Caslon italic. No fat or novelty lettering.
- One slow movement per poster, and it must loop: the drawing at `t = 1` matches `t = 0`.
- The moving version is optional. Without it the poster simply stays still.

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
| `index.html`, `site.css` | The library page and its look |
| `carousel.js` | The turning posters at the top |
| `posters/` | One picture and one short film for each item. `draw.html` holds the drawings, `make.mjs` turns them into files |
| `check.mjs` | Checks every entry. Run it before finishing. |
| `artefacts/`, `tools/` | Single-page guides and tools. Each is one HTML file, with no build step. |
| `learn/`, `artefacts/index.html` | Forward old addresses to the library |
| `assets/` | Ceci’s picture, the hand lettering font and Three.js, which turns the carousel |
| `assets/machines.js` | Hardware and prices for both local AI guides. Change a price here, then update the “What I’d buy” picks in both pages |
| `assets/readme/` | README pictures, made from the posters in the library’s look |

Preview with `python3 -m http.server 8000`.

The README names shelves, not every item, so adding an item doesn’t mean editing it.
