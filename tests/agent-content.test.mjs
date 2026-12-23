import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import ts from "typescript";

const require = createRequire(import.meta.url);
// Reuse ESLint's declared validator dependency; no new package is needed.
const Ajv = createRequire(require.resolve("eslint"))("ajv");
const { unstable_doesMiddlewareMatch } = require("next/experimental/testing/server");
const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const schema = JSON.parse(read("public/agent/schema.json"));
const index = JSON.parse(read("public/agent/index.json"));
const projects = JSON.parse(read("public/agent/projects.json"));
const validate = new Ajv({ allErrors: true }).compile(schema);

test("index and project document validate against the published JSON Schema", () => {
  for (const document of [index, projects]) {
    assert.equal(validate(document), true, JSON.stringify(validate.errors));
    assert.equal(document.author, "dot");
    assert.equal(document.generated_by, "AI");
    assert.equal(document.audience, "agent");
    assert.equal(document.provenance.user_position, "not_attributed");
    assert.equal(document.$schema, schema.$id);
    if (document.status.publication === "candidate") assert.equal(document.dates.published_at, null);
  }
});

test("schema rejects impersonation, unmarked generation, unsupported versions and extra fields", () => {
  for (const change of [
    { author: "Dario" }, { generated_by: "human" }, { audience: "human" },
    { schemaVersion: "2.0.0" }, { private_host: "example.invalid" },
  ]) assert.equal(validate({ ...projects, ...change }), false);
  const premature = structuredClone(projects);
  premature.status.publication = "published";
  premature.dates.published_at = null;
  assert.equal(validate(premature), false);
  const mislabeled = structuredClone(projects);
  mislabeled.projects[0].statements[0].attributed_to = "user";
  assert.equal(validate(mislabeled), false);
});

test("manifest lookup by stable ID and topic resolves to the actual project document", () => {
  const document = index.documents.find((record) => record.topics.includes("agent-memory"));
  assert.ok(document);
  assert.equal(document.url, "/agent/projects.json");
  const target = JSON.parse(read(`public${document.url}`));
  assert.equal(document.id, target.id);
  assert.deepEqual(document.record_ids, target.projects.map((project) => project.id));
  assert.equal(target.projects.filter((project) => project.topics.includes("agent-memory")).length, 1);
});

test("all IDs are unique and all source/relation references resolve", () => {
  const records = [index, projects, ...projects.projects, ...projects.sources,
    ...projects.projects.flatMap((project) => project.statements)];
  const ids = new Set(records.map((record) => record.id));
  assert.equal(ids.size, records.length);
  const sourceIds = new Set(projects.sources.map((source) => source.id));
  for (const record of records) {
    for (const sourceId of record.source_ids ?? []) assert.ok(sourceIds.has(sourceId));
    for (const relation of record.relations ?? []) {
      assert.ok(ids.has(relation.target_id));
      for (const sourceId of relation.source_ids) assert.ok(sourceIds.has(sourceId));
    }
  }
});

test("sources are pinned public personal READMEs and historical authorship remains unknown", () => {
  for (const source of projects.sources) {
    const url = new URL(source.url);
    assert.equal(url.protocol, "https:");
    assert.equal(url.hostname, "github.com");
    assert.match(url.pathname, /^\/dario-github\/(agent-self-evolution|biomorphic-memory)\/blob\/[a-f0-9]{40}\/README\.md$/);
    assert.ok(url.pathname.includes(source.revision));
    assert.deepEqual(source.authorship, { classification: "unknown", identity: "unknown", evidence_url: null });
  }
  for (const project of projects.projects) {
    assert.equal(project.runtime_status, "not_tested");
    for (const statement of project.statements) {
      assert.equal(statement.kind, "dot_summary");
      assert.equal(statement.attributed_to, "dot");
      assert.ok(Array.isArray(statement.value));
      for (const value of statement.value) assert.match(value, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  }
});

test("unknown source authors cannot be promoted without attribution evidence", () => {
  const mislabeled = structuredClone(projects);
  mislabeled.sources[0].authorship.classification = "human";
  assert.equal(validate(mislabeled), false);
  const quote = structuredClone(projects);
  Object.assign(quote.projects[0].statements[0], { kind: "user_public_quote", attributed_to: "user", value: "Example only" });
  assert.equal(validate(quote), false);
});

test("Agent JSON routes bypass locale redirects while human Agent pages still match", async () => {
  const source = ts.createSourceFile("middleware.ts", read("src/middleware.ts"), ts.ScriptTarget.Latest, true);
  const configStatement = source.statements.find((node) =>
    ts.isVariableStatement(node) && node.declarationList.declarations.some((declaration) => declaration.name.getText(source) === "config"),
  );
  const { outputText } = ts.transpileModule(configStatement.getText(source), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  });
  const { config } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
  for (const url of ["/agent/index.json", "/agent/projects.json", "/agent/schema.json", "/llms.txt", "/resume.md", "/cv.pdf"]) {
    assert.equal(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url }), false, url);
  }
  for (const url of ["/agent", "/zh/agent", "/en/agent", "/agent/index.json/extra", "/agent/private.json"]) {
    assert.equal(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url }), true, url);
  }
});

test("llms.txt exposes all Agent endpoints and explicit author/generation/audience labels", () => {
  const text = read("public/llms.txt");
  for (const path of ["index", "projects", "schema"]) assert.ok(text.includes(`https://www.dariolink.com/agent/${path}.json`));
  for (const label of ["author=dot", "generated_by=AI", "audience=agent", "legacy_authorship=unknown_until_verified"]) assert.ok(text.includes(label));
});
