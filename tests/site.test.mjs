import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { CV, LINKEDIN } from "../src/data/cv.ts";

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

test("retired wording stays out of everything that is published", () => {
  const retired = /技术专家|高级经理|Technical Expert|Senior Technical Manager|2000 ?多个|2,000\+|KOX|次元神笔|小黑|AgentTeam|Berlin|柏林|outlook\.com|晏|短剧|short-drama|dariozhang/i;
  const files = readdirSync(new URL("src/", root), { recursive: true })
    .filter((path) => /\.(tsx?|css)$/.test(path)).map((path) => `src/${path}`)
    .concat("public/llms.txt", "public/resume.md");
  for (const file of files) assert.doesNotMatch(read(file), retired, file);
});

test("every Chinese character on the page is in the font subset", () => {
  const charset = new Set(read("src/fonts/charset.txt"));
  const page = strings(CV).join("") + read("src/components/Figures.tsx");
  const missing = [...new Set(page)].filter((c) => c.codePointAt(0) >= 0x3000 && c !== "鿿" && !charset.has(c));
  assert.deepEqual(missing, []);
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
