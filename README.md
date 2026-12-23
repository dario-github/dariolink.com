# dariolink.com

Source of [dariolink.com](https://www.dariolink.com), my one-page résumé site typeset like a paper, in Chinese and English.

It has two readers:

- **People** get `/zh` and `/en`: a table of roles, two figures, and one row per piece of work (problem, design, result).
- **AI assistants** get [`/resume.md`](https://www.dariolink.com/resume.md), a longer plain-text version, listed in [`/llms.txt`](https://www.dariolink.com/llms.txt).

## Structure

| Path | What it holds |
|---|---|
| `src/data/cv.ts` | All page text, both languages |
| `src/components/Paper.tsx` | The page |
| `src/components/Figures.tsx` | The two figures: SVG on wide screens, a list on phones |
| `src/fonts/` | Noto Serif SC and STIX Two Text, cut down to the characters used |
| `public/resume.md`, `public/cv.pdf` | Plain-text and PDF versions |

## Development

Node 24.

```bash
npm install
npm run dev
npm test && npm run lint && npm run build
```

After adding new Chinese characters, rebuild the fonts with `scripts/subset-fonts.py`. The tests fail if a character is missing.
