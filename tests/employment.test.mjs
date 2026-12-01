import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";
import { CAREER_BRIEF } from "../src/data/about.ts";
import { FEATURED_PROJECTS } from "../src/data/agent.ts";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

function importExpression(name, expression) {
  const { outputText } = ts.transpileModule(`export const ${name} = ${expression};`, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

test("career summary shows current AI platform role from May 2026 and closes BlueFocus in May 2026", () => {
  assert.equal(CAREER_BRIEF[0].company, "AI 生产平台");
  assert.equal(CAREER_BRIEF[0].title, "AI 平台负责人（技术专家）");
  assert.equal(CAREER_BRIEF[0].titleEn, "AI Platform Lead (Technical Expert)");
  assert.equal(CAREER_BRIEF[0].period, "2026.05 — 至今");
  const prior = CAREER_BRIEF.find((record) => record.company === "蓝色光标");
  assert.equal(prior.period, "2023.05 — 2026.05");
  assert.equal(prior.periodEn, "May 2023 — May 2026");
});

test("bilingual experience arrays end BlueFocus in May 2026 and keep public-safe wording", async () => {
  const parsed = ts.createSourceFile("experience.tsx", read("src/app/[locale]/experience/page.tsx"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  for (const name of ["EXPERIENCES_ZH", "EXPERIENCES_EN"]) {
    const declaration = parsed.statements.filter(ts.isVariableStatement)
      .flatMap((statement) => [...statement.declarationList.declarations])
      .find((node) => node.name.getText(parsed) === name);
    const records = (await importExpression(name, declaration.initializer.getText(parsed)))[name];
    assert.match(records[0].company, /AI 生产平台|AI Production Platform/);
    assert.match(records[0].title, /技术专家|Technical Expert/);
    const prior = records.find((record) => record.company.includes("BlueFocus"));
    assert.match(prior.period, /2026\.05|May 2026/);
    assert.doesNotMatch(prior.period, /至今|Present/);
  }
});

test("Person JSON-LD uses canonical public GitHub profile and omits internal domains", async () => {
  const parsed = ts.createSourceFile("layout.tsx", read("src/app/[locale]/layout.tsx"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let personExpression;
  function visit(node) {
    if (ts.isCallExpression(node) && node.expression.getText(parsed) === "JSON.stringify") {
      const expression = node.arguments[0];
      if (expression.getText(parsed).includes('"@type": "Person"')) personExpression = expression.getText(parsed);
    }
    ts.forEachChild(node, visit);
  }
  visit(parsed);
  const { person } = await importExpression("person", personExpression);
  assert.ok(person.sameAs.includes("https://github.com/dario-github"));
  assert.equal("worksFor" in person, false);
  assert.equal("jobTitle" in person, false);
});

test("bilingual metadata and machine discovery align on public role and sanitized boundaries", () => {
  for (const locale of ["zh", "en"]) {
    const dict = JSON.parse(read(`src/i18n/${locale}.json`));
    for (const text of [dict.meta.description, dict.hero.text, dict.about.metaDesc, dict.about.role, dict.experience.metaDesc]) {
      assert.match(text, /AI 生产平台|AI 平台负责人|AI production platform|AI Platform Lead|AI platform lead/);
    }
    assert.doesNotMatch(dict.sidebar.taglines.join(" "), /AI 技术总监|AI Tech Director/);
  }
  const llms = read("public/llms.txt");
  assert.ok(llms.includes("Current role: AI Platform Lead"));
  assert.ok(llms.includes("Previous employer: BlueFocus (蓝色光标), ended May 2026"));
  assert.ok(llms.includes("github.com/dario-github"));
  assert.ok(llms.includes("zdclink@gmail.com"));
  assert.doesNotMatch(llms, /Role: AI Tech Director at BlueFocus/);
});

test("featured work remains historical or personal", () => {
  assert.match(FEATURED_PROJECTS[0].context, /历史工作项目.*2026-05/);
  assert.match(FEATURED_PROJECTS[1].context, /个人项目.*未核实/);
  assert.match(FEATURED_PROJECTS[2].context, /历史/);
});
