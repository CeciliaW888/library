# Design System

Artefacts in this repo share one type system so the set reads as a family, while each keeps its own accent colour. Think of the gallery as a magazine: one house style, but every feature spread gets its own art direction.

## Type system

| Role | Typeface |
|------|----------|
| Display serif | **Fraunces** |
| Body | **Inter** |
| Mono / labels | **JetBrains Mono** |

Loaded from Google Fonts. `font-optical-sizing: auto` lets Fraunces adapt across display and body sizes.

## Shared grammar

What stays consistent across every artefact:

- Mono "kicker" labels above section titles, in sentence case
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

The library matches ceciliawang.net: **DM Serif Display** and **DM Sans**, a morning sky and one dusky pink accent.

**Covers: same object, different art.** Size, lettering and title position never change. Colour and drawing always do.

| Shape | Meaning |
|-------|---------|
| Book with pages | Course |
| Sheet with a folded corner | Guide |
| Rounded tag with a slot | Something to play with |

- The drawing comes from the subject: a map pyramid for maps, a wafer for chips. No stock icons.
- Flat shapes, one background, one lettering colour, one accent.
- Keep drawings below the title, in the lower 60% of the cover.
- Put different colours next to each other on a shelf.

## Conventions

- **Light only.** No dark themes, and no switching to dark when the computer does. Covers use light or bright colours.
- One self-contained `.html` per guide or tool, with no build step.
- Relative links inside the repo, so it stays portable on GitHub Pages.
- Everything listed lives in `library.js`.
