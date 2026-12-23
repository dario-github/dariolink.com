# dariolink.com

Source of [dariolink.com](https://www.dariolink.com), a personal site typeset like a paper, in Chinese and English.

It has two readers:

- **People** get a one-page introduction at `/zh` and `/en`, with `/research` (method, numbers and limits of each study), `/writing` (illustrated articles in Chinese, with English summaries) and `/cv` (the full résumé).
- **AI assistants** get [`/resume.md`](https://www.dariolink.com/resume.md), a longer plain-text version, listed in [`/llms.txt`](https://www.dariolink.com/llms.txt).

## Structure

| Path | What it holds |
|---|---|
| `src/data/cv.ts` | Résumé text, both languages |
| `src/data/research.ts` | Research entries, both languages |
| `src/data/writing.ts`, `src/data/articles.ts` | Article titles and summaries; article text |
| `src/scenes/` | The drawings and charts in the articles and on the homepage: SVG and HTML, no images |
| `public/mark.svg` | Watermark laid over articles and figures |
| `src/components/Home.tsx`, `src/components/Paper.tsx` | The introduction and the résumé |
| `src/components/Figures.tsx`, `src/components/Charts.tsx` | Figures: SVG with a list version for phones, and small HTML charts |
| `src/fonts/` | Noto Serif SC and STIX Two Text, cut down to the characters used. `text-*` holds the extra characters of the articles |
| `public/resume.md`, `public/cv.pdf` | Plain-text and PDF versions |

## Development

Node 24.

```bash
npm install
npm run dev
npm test && npm run lint && npm run build
```

After adding new Chinese characters, rebuild the fonts with `scripts/subset-fonts.py`. The tests fail if a character is missing.

## Rights

Text and figures © Dongcheng Zhang (章东丞), all rights reserved. Please do not republish them without permission. Fonts are under the SIL Open Font License 1.1. Some small icons come from Phosphor Icons, MIT licence (`src/scenes/LICENSE-phosphor.txt`).
