# Ceci’s library

Everything I’ve made to understand something, in one searchable place: courses, guides and small tools.

- **Library:** https://ceciliaw888.github.io/html-tools/
- **Learn data and AI:** https://ceciliaw888.github.io/html-tools/learn/

## Add something

Open `library.js`, copy an entry, change it and save. It gets a cover, a place on its shelf and becomes searchable. Every field is explained at the top of the file.

- **One page?** Put the HTML file in `artefacts/` (to read) or `tools/` (to use), then add an entry.
- **A course with chapters?** Give it its own repo and page, then add an entry with the full address.

Then run `node check.mjs`, which reports anything missing or off-style. Claude Code follows `CLAUDE.md`, so you can also just ask it to “add this to the library”.

It isn’t finished until it has an entry. The library is public, so keep private notes, work material and family details out of it.

## Files

| Path | What it is |
|------|------------|
| `library.js` | The list of everything, and the learning path. Usually the only file you need to edit. |
| `covers.js` | Draws the covers, and shared code |
| `site.css` | The look of the library pages |
| `CLAUDE.md`, `check.mjs` | The rules for adding things, and the check that enforces them |
| `index.html` | The library |
| `learn/` | The learning path |
| `artefacts/` | Single-page guides. Its index sends old gallery links to the library. |
| `tools/` | Single-page tools |

There is no build step. Each guide and tool is one self-contained HTML file, though a few load a library or map data from the web.

## Progress and recent items

Courses save finished days in the browser. They share the `ceciliaw888.github.io` address with the library, so it can show where you’re up to. This works per browser, and would stop if the library moved to another domain. Nothing is sent anywhere.

## Preview

```bash
python3 -m http.server 8000   # then open http://localhost:8000/
```
