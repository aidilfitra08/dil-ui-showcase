import assert from "node:assert/strict";
import test from "node:test";

import {
  COMPONENT_CATEGORIES,
  COMPONENT_DOCS,
  filterComponentDocs,
  formatJsxProps,
  getComponentDoc,
  getAdjacentComponentDocs,
  parseStoredThemePreference,
} from "./component-docs.ts";

test("COMPONENT_DOCS defines full dil-ui@1.1.0 catalog including RichText, RichTextEditor, and all 8 data-entry pickers", () => {
  assert.ok(COMPONENT_DOCS.length >= 46, `Expected >= 46 docs, got ${COMPONENT_DOCS.length}`);

  const slugs = new Set();
  for (const doc of COMPONENT_DOCS) {
    assert.ok(doc.slug.length > 0, "slug must be non-empty");
    assert.equal(slugs.has(doc.slug), false, `duplicate slug: ${doc.slug}`);
    slugs.add(doc.slug);

    assert.ok(
      COMPONENT_CATEGORIES.includes(doc.category),
      `invalid category ${doc.category} on ${doc.slug}`,
    );
    assert.ok(doc.imports.length > 0, `${doc.slug} must list named imports`);
    assert.ok(doc.props.length > 0, `${doc.slug} must document at least one prop`);

    const snippet = doc.buildSnippet(doc.defaultValues);
    assert.match(snippet, /from "dil-ui"/, `${doc.slug} snippet must import from "dil-ui"`);
    assert.ok(
      snippet.includes(doc.name) || doc.imports.some((imp) => snippet.includes(imp)),
      `${doc.slug} snippet must reference component ${doc.name}`,
    );
  }

  for (const requiredSlug of [
    "rich-text",
    "rich-text-editor",
    "combobox",
    "multi-select",
    "date-picker",
    "date-range-picker",
    "date-time-picker",
    "month-picker",
    "time-picker",
    "time-range-picker",
    "avatar",
    "chart",
    "toast",
    "counter",
    "marquee",
    "surface-overlay",
  ]) {
    assert.ok(slugs.has(requiredSlug), `missing required component doc: ${requiredSlug}`);
  }

  const dataEntryDocs = filterComponentDocs("", "Data Entry");
  assert.equal(dataEntryDocs.length, 8);
});

test("getComponentDoc finds known slugs and returns undefined for unknown slugs", () => {
  const button = getComponentDoc("button");
  assert.equal(button?.name, "Button");
  assert.equal(getComponentDoc("non-existent-widget"), undefined);
});

test("filterComponentDocs filters by category and case-insensitive search query", () => {
  const all = filterComponentDocs("", "All");
  assert.equal(all.length, COMPONENT_DOCS.length);

  const actions = filterComponentDocs("", "Actions");
  assert.ok(actions.length >= 2);
  assert.ok(actions.every((doc) => doc.category === "Actions"));

  const carouselMatches = filterComponentDocs("carousel", "All");
  assert.deepEqual(
    carouselMatches.map((doc) => doc.slug),
    ["media-carousel"],
  );

  const empty = filterComponentDocs("zzzz-no-match", "All");
  assert.equal(empty.length, 0);
});

test("formatJsxProps omits defaults and formats strings, booleans, and numbers cleanly", () => {
  const result = formatJsxProps([
    { name: "variant", value: "primary", defaultValue: "primary" },
    { name: "size", value: "lg", defaultValue: "md" },
    { name: "disabled", value: true, defaultValue: false },
    { name: "loop", value: false, defaultValue: true },
    { name: "maxFiles", value: 3, defaultValue: undefined },
  ]);

  assert.equal(result, 'size="lg" disabled loop={false} maxFiles={3}');
});

test("getAdjacentComponentDocs returns previous and next entries for pagination", () => {
  const first = getAdjacentComponentDocs(COMPONENT_DOCS[0].slug);
  assert.equal(first.previous, undefined);
  assert.equal(first.next?.slug, COMPONENT_DOCS[1].slug);

  const middle = getAdjacentComponentDocs(COMPONENT_DOCS[1].slug);
  assert.equal(middle.previous?.slug, COMPONENT_DOCS[0].slug);
  assert.equal(middle.next?.slug, COMPONENT_DOCS[2].slug);

  const last = getAdjacentComponentDocs(COMPONENT_DOCS[COMPONENT_DOCS.length - 1].slug);
  assert.equal(last.previous?.slug, COMPONENT_DOCS[COMPONENT_DOCS.length - 2].slug);
  assert.equal(last.next, undefined);
});

test("parseStoredThemePreference validates preset and mode and falls back cleanly", () => {
  assert.deepEqual(
    parseStoredThemePreference(JSON.stringify({ preset: "retroterminal", mode: "dark" })),
    { preset: "retroterminal", mode: "dark" },
  );

  assert.deepEqual(
    parseStoredThemePreference(JSON.stringify({ preset: "unknown", mode: "invalid" })),
    { preset: "editorial", mode: "system" },
  );

  assert.deepEqual(parseStoredThemePreference("{malformed"), {
    preset: "editorial",
    mode: "system",
  });

  assert.deepEqual(parseStoredThemePreference(null), {
    preset: "editorial",
    mode: "system",
  });
});
