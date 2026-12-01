import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";
import { FIELDNOTES, FIELDNOTE_CONTENT, UNIQUE_FIELDNOTES } from "../src/data/fieldnotes.ts";
import { locales } from "../src/i18n/config.ts";

const root = new URL("../", import.meta.url);
const dataUrl = new URL("src/data/fieldnotes.ts", root).href;
const configUrl = new URL("src/i18n/config.ts", root).href;
const detailPath = "src/app/[locale]/fieldnotes/[slug]/page.tsx";

// The isolated main branch is the untouched source for this preservation fix.
function originalSource(path) {
  return execFileSync("git", ["-c", "core.fsmonitor=false", "show", `main:${path}`], {
    cwd: fileURLToPath(root),
    encoding: "utf8",
  });
}

function currentSource(path) {
  return readFileSync(new URL(path, root), "utf8");
}

function moduleUrl(source) {
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  });
  return `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`;
}

function parse(source) {
  return ts.createSourceFile("page.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
}

// Run the actual pure route/metadata functions without rendering the Next app.
function detailFunctions(source, sourceDataUrl, unique = false) {
  const parsed = parse(source);
  const functions = parsed.statements.filter((node) =>
    ts.isFunctionDeclaration(node) &&
    ["generateStaticParams", "generateMetadata"].includes(node.name?.text),
  );
  assert.equal(functions.length, 2);
  const imports = `import { FIELDNOTES${unique ? ", UNIQUE_FIELDNOTES" : ""} } from ${JSON.stringify(sourceDataUrl)};
    import { locales } from ${JSON.stringify(configUrl)};`;
  return import(moduleUrl(imports + functions.map((node) => node.getText(parsed)).join("\n")));
}

const baselineDataUrl = moduleUrl(originalSource("src/data/fieldnotes.ts"));
const baselineData = await import(baselineDataUrl);
const baselineDetailSource = originalSource(detailPath);
const detailSource = currentSource(detailPath);
const currentDetail = await detailFunctions(detailSource, dataUrl, true);
const baselineDetail = await detailFunctions(
  baselineDetailSource,
  baselineDataUrl,
  baselineDetailSource.includes("UNIQUE_FIELDNOTES"),
);

test("all 51 raw records, both reference versions and article bodies remain unchanged", () => {
  assert.equal(FIELDNOTES.length, 51);
  assert.deepEqual(FIELDNOTES, baselineData.FIELDNOTES);
  assert.deepEqual(FIELDNOTE_CONTENT, baselineData.FIELDNOTE_CONTENT);
  const counts = Map.groupBy(FIELDNOTES, (note) => note.slug);
  assert.equal([...counts.values()].filter((notes) => notes.length > 1).length, 6);
});

test("45 public notes retain stable first occurrences and original object identities", () => {
  const originalSlugs = [...new Set(FIELDNOTES.map((note) => note.slug))];
  assert.equal(UNIQUE_FIELDNOTES.length, 45);
  assert.deepEqual(UNIQUE_FIELDNOTES.map((note) => note.slug), originalSlugs);
  for (const note of UNIQUE_FIELDNOTES) {
    assert.equal(note, FIELDNOTES.find((original) => original.slug === note.slug));
  }
});

test("public llms.txt counts match the unique collection", () => {
  const text = currentSource("public/llms.txt");
  assert.equal(Number(text.match(/Maintains (\d+) fieldnotes/)[1]), UNIQUE_FIELDNOTES.length);
  assert.equal(Number(text.match(/Research notes \((\d+) articles\)/)[1]), UNIQUE_FIELDNOTES.length);
});

test("actual static parameters produce exactly 90 unique, unchanged zh/en routes", async () => {
  const parameters = await currentDetail.generateStaticParams();
  const routes = parameters.map(({ locale, slug }) => `/${locale}/fieldnotes/${slug}`);
  const originalParameters = await baselineDetail.generateStaticParams();
  const originalRoutes = originalParameters.map(({ locale, slug }) => `/${locale}/fieldnotes/${slug}`);
  assert.deepEqual(locales, ["zh", "en"]);
  assert.equal(routes.length, 90);
  assert.equal(new Set(routes).size, 90);
  assert.deepEqual(routes, [...new Set(originalRoutes)]);
});

test("actual metadata preserves the original first-match choice for every route", async () => {
  for (const { locale, slug } of await currentDetail.generateStaticParams()) {
    const props = { params: Promise.resolve({ locale, slug }) };
    assert.deepEqual(
      await currentDetail.generateMetadata(props),
      await baselineDetail.generateMetadata(props),
    );
  }
});

test("detail record and article-body selection statements are unchanged", () => {
  function selectionStatements(source) {
    const parsed = parse(source);
    const page = parsed.statements.find((node) =>
      ts.isFunctionDeclaration(node) && node.name?.text === "FieldnoteDetailPage",
    );
    const statements = page.body.statements.filter((node) =>
      ts.isVariableStatement(node) && node.declarationList.declarations.some((declaration) =>
        ["note", "paragraphs"].includes(declaration.name.getText(parsed)),
      ),
    );
    assert.equal(statements.length, 2);
    return statements.map((node) => node.getText(parsed));
  }
  assert.deepEqual(selectionStatements(detailSource), selectionStatements(baselineDetailSource));
});

test("actual RSS has 45 unique GUIDs with unchanged first-occurrence items and URLs", async () => {
  async function feed(source, sourceDataUrl) {
    const route = await import(moduleUrl(source.replace("@/data/fieldnotes", sourceDataUrl)));
    const response = route.GET();
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "application/xml; charset=utf-8");
    return response.text();
  }
  const originalXml = await feed(originalSource("src/app/feed.xml/route.ts"), baselineDataUrl);
  const xml = await feed(currentSource("src/app/feed.xml/route.ts"), dataUrl);
  const items = [...xml.matchAll(/<item>[\s\S]*?<\/item>/g)].map(([item]) => item);
  const originalItems = [...originalXml.matchAll(/<item>[\s\S]*?<\/item>/g)].map(([item]) => item);
  const guid = (item) => item.match(/<guid[^>]*>([^<]+)<\/guid>/)[1];
  const originalFirstItems = new Map();
  for (const item of originalItems) {
    if (!originalFirstItems.has(guid(item))) originalFirstItems.set(guid(item), item);
  }
  assert.equal(items.length, 45);
  assert.equal(new Set(items.map(guid)).size, 45);
  assert.deepEqual(items, [...originalFirstItems.values()]);
});

test("actual previous/next navigation visits each unique note once in stable order", () => {
  const parsed = parse(detailSource);
  const statements = [];
  function visit(node) {
    if (ts.isVariableStatement(node) && node.declarationList.declarations.some((declaration) =>
      ["idx", "prev", "next"].includes(declaration.name.getText(parsed)),
    )) statements.push(node.getText(parsed));
    ts.forEachChild(node, visit);
  }
  visit(parsed);
  assert.equal(statements.length, 3);
  const { outputText } = ts.transpileModule(statements.join("\n"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022 },
  });
  const navigation = new Function("UNIQUE_FIELDNOTES", "slug", `${outputText}\nreturn { prev, next };`);
  UNIQUE_FIELDNOTES.forEach((note, index) => {
    const { prev, next } = navigation(UNIQUE_FIELDNOTES, note.slug);
    assert.equal(prev, UNIQUE_FIELDNOTES[index - 1] ?? null);
    assert.equal(next, UNIQUE_FIELDNOTES[index + 1] ?? null);
  });
});
