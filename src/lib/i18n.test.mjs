import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_LOCALE,
  SHOWCASE_MESSAGES,
  SUPPORTED_LOCALES,
  getShowcaseMessages,
  isLocale,
  parseStoredLocale,
  resolveLocaleFromSearch,
} from "./i18n.ts";

test("SUPPORTED_LOCALES exposes en and id with identical message keys", () => {
  assert.deepEqual(SUPPORTED_LOCALES, ["en", "id"]);
  assert.equal(DEFAULT_LOCALE, "en");
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("id"), true);
  assert.equal(isLocale("fr"), false);

  const enKeys = Object.keys(SHOWCASE_MESSAGES.en).sort();
  const idKeys = Object.keys(SHOWCASE_MESSAGES.id).sort();
  assert.deepEqual(idKeys, enKeys);

  for (const key of enKeys) {
    assert.ok(SHOWCASE_MESSAGES.en[key].length > 0, `empty en key: ${key}`);
    assert.ok(SHOWCASE_MESSAGES.id[key].length > 0, `empty id key: ${key}`);
  }
});

test("parseStoredLocale and resolveLocaleFromSearch validate and fall back to en", () => {
  assert.equal(parseStoredLocale("id"), "id");
  assert.equal(parseStoredLocale("en"), "en");
  assert.equal(parseStoredLocale("invalid"), "en");
  assert.equal(parseStoredLocale(null), "en");

  assert.equal(resolveLocaleFromSearch("?lang=id"), "id");
  assert.equal(resolveLocaleFromSearch("?foo=1&lang=EN"), "en");
  assert.equal(resolveLocaleFromSearch("?lang=xx"), null);
  assert.equal(resolveLocaleFromSearch(""), null);

  assert.equal(getShowcaseMessages("id").navComponents, "Komponen");
});
