# Design System

Artefacts in this repo share one type system so the set reads as a family, while each keeps its own accent colour. Think of the gallery as a magazine: one house style, but every feature spread gets its own art direction.

## Type for guides

The title font follows the subject. Everything else stays the same.

| Role | Typeface | Use it for |
|------|----------|------------|
| Title, plain (default) | **Familjen Grotesk** 600 | Data, technical and work topics |
| Title, reading | **Newsreader** 500 | Money, policy, history, ideas |
| Title, hand | **Excalifont** 400 | Personal or playful pages only |
| Text and labels | **Nunito Sans** | Everything that isn’t a title |
| Code | **JetBrains Mono** | Real code only, never labels |

Hand lettering on a serious subject makes it look less credible. If unsure, use plain.

**Don’t use** Inter, Space Grotesk, Instrument Serif, Fraunces, Geist, Poppins, Montserrat, Roboto, Open Sans, Lato or Playfair Display. AI picks them by default, so pages look generated.

## Shared grammar

What stays consistent across every artefact:

- No tiny spaced-out capitals above titles
- Body text 16px or more, nothing under 14px, contrast at least 4.5:1
- Numbered sections and cards
- Hairline (1px) borders and dividers
- `fadeUp` entrance animation on scroll

## Varied by theme

What changes per artefact — accent colour and component density — chosen by domain:

| Artefact | Mood | Accent |
|----------|------|--------|
| Berkshire 13F | Light, financial | Gold |
| US National Defense Strategy | Light, steel | Steel blue |
| ASGS explainer | Light, technical | Teal / azure |
| Web Scraping Field Guide | Light, editorial | Warm paper |

## The library

A quiet white page with a row of printed posters. The page stays calm so the colour comes from the work.

| Part | Choice |
|------|--------|
| Page | White `#FFFFFF`, with warm grey lines `#E6E5E1` |
| Words | Deep green `#003F33`, titles `#0B755C` |
| Highlight | Pink `#EE9CB2` for the name and lines, `#F8CDD8` behind the changing word, `#BF4269` for small labels |
| One rule | Gold `#FFD372`, under the title of an opened poster |
| Headline and titles | Mukta 200 and 300 |
| Summaries | Source Serif 4, with italics for counts |
| Name | Sacramento, only for “Ceci’s library” |

- Pink is a highlight, never the page colour.
- Category labels are small spaced capitals under an italic count. This is the one place they are allowed.
- The carousel is the opening, not the whole page. The full list, with a name and summary for every item, starts just below it.
- Posters hang straight when still and bend only while they move.
- Everything works without the carousel: the list is plain links. People who turn off motion get still posters.

## The motion gallery

Curated and polished, not playful. White walls, light Public Sans titles, lots of space, and a different hang in every room. The page opens on the best piece. Controls live in the viewer, beside the piece they change. Movement is slow and eased, with no bounces, characters or thick outlines. Hand lettering never appears here. Replace a weak piece instead of adding a thirteenth.

## Conventions

- **Light only.** No dark themes, and no switching to dark when the computer does.
- One self-contained `.html` per guide or tool, with no build step.
- Relative links inside the repo, so it stays portable on GitHub Pages.
- Everything listed lives in `library.js`.
