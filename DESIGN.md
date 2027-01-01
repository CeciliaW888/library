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

An ink notebook, in the soft-ink style of the `ceci-character` skill.

| Part | Choice |
|------|--------|
| Page | Dotted paper `#FBFAF6`, sheet `#FFFDF8` |
| Ink | `#1D1B19` |
| Colours | Coral `#E2694E`, blue `#2B478F`. Helpers: yellow `#F6C95C`, green `#8FB996` |
| Headings | Excalifont, with Xiaolai 小赖 for Chinese |
| Reading text | Nunito Sans |

**One palette, different drawings.** Every item uses the same colours, paper and line. Only the drawing changes. Nothing gets a colour of its own, so new items never need a colour decision.

- Coral marks one thing at a time: the underline, the chosen shelf, the key part of a drawing.
- Coral is too light for small text. Use blue or ink.
- Hand lettering is for headings and short lines, never paragraphs.
- New Chinese titles may need another Xiaolai file in `assets/fonts`. Until then they use a system font.

## Conventions

- **Light only.** No dark themes, and no switching to dark when the computer does.
- One self-contained `.html` per guide or tool, with no build step.
- Relative links inside the repo, so it stays portable on GitHub Pages.
- Everything listed lives in `library.js`.
