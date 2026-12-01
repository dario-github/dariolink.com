import assert from "node:assert/strict";
import test from "node:test";
import { UNIQUE_FIELDNOTES } from "../src/data/fieldnotes.ts";
import { localizedHref, switchLocalePath } from "../src/lib/navigation.ts";

test("search destinations keep the active locale, including the home destination", () => {
  for (const locale of ["zh", "en"]) {
    assert.equal(localizedHref("/", locale), `/${locale}`);
    for (const route of ["/about", "/experience", "/projects", "/agent", "/fieldnotes"]) {
      assert.equal(localizedHref(route, locale), `/${locale}${route}`);
    }
    for (const note of UNIQUE_FIELDNOTES) {
      assert.equal(localizedHref(`/fieldnotes/${note.slug}`, locale), `/${locale}/fieldnotes/${note.slug}`);
    }
  }
});

test("language round trips preserve every public note slug and nested human route", () => {
  for (const route of ["", "/", "/projects", "/agent", ...UNIQUE_FIELDNOTES.map((note) => `/fieldnotes/${note.slug}`)]) {
    const zh = `/zh${route}`;
    const en = switchLocalePath(zh, "zh", "en");
    assert.equal(en, `/en${route}`);
    assert.equal(switchLocalePath(en, "en", "zh"), zh);
  }
  assert.equal(switchLocalePath("/engineering", "en", "zh"), "/zh/engineering");
});
