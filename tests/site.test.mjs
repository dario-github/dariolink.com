import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { ARTICLES } from "../src/data/articles.ts";
import { CV, LINKEDIN } from "../src/data/cv.ts";
import { RESEARCH, RESEARCH_TEXT } from "../src/data/research.ts";
import { FEATURED, UI } from "../src/data/site.ts";
import { GROUPS, MERGED, WRITING } from "../src/data/writing.ts";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const strings = (value) =>
  typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(strings) : [];

test("titles and dates match the résumé", () => {
  assert.deepEqual(CV.zh.employers.map((e) => [e.org, e.role, e.period]), [
    ["中文在线", "AI 平台产研负责人", "2026.05 至今"],
    ["蓝色光标", "技术副总监", "2023.05 至 2026.05"],
    ["奇绩创坛", "因果算法研究员", "2021.07 至 2022.08"],
    ["同花顺", "NLP 算法工程师", "2018.05 至 2021.05"],
  ]);
  const resume = read("public/resume.md");
  for (const e of CV.zh.employers) assert.ok(resume.includes(e.role), e.role);
});

test("both languages carry the same records", () => {
  const shape = (cv) => ({
    timeline: cv.timeline.length,
    employers: cv.employers.map((e) => [e.id, e.blocks.map((b) => [b.figure, b.rows.length])]),
    projects: cv.projects.map((p) => [p.name, p.url]),
  });
  assert.deepEqual(shape(CV.zh), shape(CV.en));
});

test("numbers in the Chinese page appear in the English page", () => {
  const numbers = (cv) => new Set(strings(cv.employers.map((e) => e.blocks)).concat(strings(cv.projects)).join(" ").match(/\d+(?:\.\d+)?(?:%|\/\d+)/g));
  const en = numbers(CV.en);
  for (const n of numbers(CV.zh)) assert.ok(en.has(n), n);
});

test("every Chinese character is in a font subset", () => {
  const site = new Set(read("src/fonts/charset.txt"));
  const withArticles = new Set([...site, ...read("src/fonts/charset-text.txt")]);
  const missing = (text, charset) => [...new Set(text)].filter((c) => c.codePointAt(0) >= 0x3000 && c !== "鿿" && !charset.has(c));
  const pages = strings([CV, UI, WRITING, GROUPS, RESEARCH, RESEARCH_TEXT]).join("") + read("src/components/Figures.tsx") + read("src/components/Charts.tsx");
  assert.deepEqual(missing(pages, site), []);
  const drawings = readdirSync(new URL("src/scenes/", root)).map((f) => read(`src/scenes/${f}`)).join("");
  assert.deepEqual(missing(strings(ARTICLES).join("") + drawings, withArticles), []);
});

test("every listed article has a text, a date and an origin note", () => {
  assert.deepEqual(WRITING.map((a) => a.slug).sort(), Object.keys(ARTICLES).sort());
  for (const a of WRITING) {
    assert.match(a.date, /^20\d\d-\d\d-\d\d$/, a.slug);
    assert.match(ARTICLES[a.slug].origin, /写于/, a.slug);
  }
  for (const slug of FEATURED) assert.ok(ARTICLES[slug], slug);
  const covers = read("src/components/Covers.tsx");
  for (const a of WRITING) assert.ok(covers.includes(`"${a.slug}"`), a.slug);
});

test("every article has a drawing, and every drawing is used", () => {
  const listed = read("src/scenes/index.ts").split("ART: ")[1];
  const names = new Set([...listed.matchAll(/(?:"([\w-]+)"|\b([a-z]\w*)): [A-Z]/g)].map((m) => m[1] ?? m[2]));
  const used = new Set();
  for (const [slug, { body }] of Object.entries(ARTICLES)) {
    const parts = body.filter((x) => typeof x !== "string");
    assert.ok(parts.some((x) => "art" in x || "figure" in x), slug);
    for (const x of parts) if ("art" in x) { assert.ok(names.has(x.art), x.art); used.add(x.art); }
  }
  assert.deepEqual([...names].filter((n) => !used.has(n)), []);
});

test("notes that were merged point to an article", () => {
  for (const [old, slug] of Object.entries(MERGED)) { assert.ok(ARTICLES[slug], slug); assert.equal(ARTICLES[old], undefined); }
});

test("research entries match across languages and link to real articles", () => {
  const shape = (list) => list.map((s) => [s.id, s.figure, s.links.map((l) => l.url)]);
  assert.deepEqual(shape(RESEARCH.zh), shape(RESEARCH.en));
  const numbers = (list) => new Set(strings(list).join(" ").match(/\d+(?:\.\d+)?(?:%|\/\d+)/g));
  const en = numbers(RESEARCH.en);
  for (const n of numbers(RESEARCH.zh)) assert.ok(en.has(n), n);
  for (const { url } of RESEARCH.zh.flatMap((s) => s.links)) if (url.startsWith("/zh/writing/")) assert.ok(ARTICLES[url.slice(12)], url);
});

test("references, linked files and the archive boundary hold", () => {
  for (const cv of Object.values(CV)) {
    for (const [, n] of strings(cv.employers).join(" ").matchAll(/\[(\d)\]/g)) assert.ok(cv.projects[n - 1], n);
  }
  for (const path of ["public/cv.pdf", "public/resume.md"]) assert.ok(existsSync(new URL(path, root)), path);
  assert.match(LINKEDIN, /dongcheng-dario-z-033637a0/);
  assert.ok(read("public/llms.txt").includes(LINKEDIN));
  assert.ok(JSON.parse(read("tsconfig.json")).exclude.includes("_archive"));
  for (const path of ["fieldnotes", "agent"]) assert.equal(existsSync(new URL(`src/app/[locale]/${path}/`, root)), false);
});

test("files in public are served as they are, without a language redirect", () => {
  const matcher = new RegExp("^" + read("src/middleware.ts").match(/"(\/\(\(\?!.*)",/)[1].replaceAll("\\\\", "\\") + "$");
  for (const f of readdirSync(new URL("public/", root))) if (/\.\w+$/.test(f)) assert.doesNotMatch(`/${f}`, matcher, f);
  assert.match("/writing", matcher);
});
