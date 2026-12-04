import { useState } from "react";
import { Alert, Badge, Button, Card, Input, Label } from "dil-ui";

import {
  COMPONENT_CATEGORIES,
  COMPONENT_DOCS,
  filterComponentDocs,
  type CategoryFilter,
} from "../lib/component-docs";
import ShowcaseShell, { useShowcaseLocale } from "./ShowcaseShell";

const ALL_FILTERS: readonly CategoryFilter[] = ["All", ...COMPONENT_CATEGORIES];

function ComponentsIndexInner() {
  const { t } = useShowcaseLocale();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");

  const filtered = filterComponentDocs(query, category);

  const handleReset = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 md:py-14">
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">{t.componentsBadge}</Badge>
          <Badge variant="outline">
            {COMPONENT_DOCS.length} {t.componentsCountLabel}
          </Badge>
        </div>
        <h1 className="showcase-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {t.componentsHeading}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--dil-color-muted-text)]">
          {t.componentsSubtitle}
        </p>
      </section>

      <Card padding="lg" className="space-y-4">
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div className="space-y-1.5">
            <Label htmlFor="component-search">{t.searchLabel}</Label>
            <Input
              id="component-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.searchPlaceholder}
            />
          </div>

          <div className="flex items-center justify-between gap-2 md:justify-end">
            <Badge variant="secondary" aria-live="polite">
              {filtered.length} / {COMPONENT_DOCS.length} {t.shownLabel}
            </Badge>
            {query || category !== "All" ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
              >
                {t.clearFilters}
              </Button>
            ) : null}
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap gap-2 pt-1"
        >
          {ALL_FILTERS.map((item) => (
            <Button
              key={item}
              type="button"
              size="xs"
              variant={category === item ? "primary" : "outline"}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item === "All" ? t.allCategories : item}
            </Button>
          ))}
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Alert variant="info" title={t.noMatchesTitle}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>
              &quot;{query}&quot; ({category})
            </span>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={handleReset}
            >
              {t.resetFilters}
            </Button>
          </div>
        </Alert>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc) => (
            <a
              key={doc.slug}
              href={`/components/${doc.slug}`}
              className="group block h-full cursor-pointer rounded-[var(--dil-radius-md)] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
            >
              <Card
                padding="lg"
                className="flex h-full cursor-pointer flex-col justify-between gap-4 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[var(--dil-color-primary)] group-hover:shadow-[var(--dil-shadow-md)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="showcase-heading text-lg font-bold text-[var(--dil-color-text)] group-hover:text-[var(--dil-color-primary-text)]">
                      {doc.name}
                    </h2>
                    <Badge variant="outline" className="text-[10px]">
                      {doc.category}
                    </Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--dil-color-muted-text)]">
                    {doc.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--dil-color-border)] pt-3 text-xs">
                  <span className="showcase-mono text-[var(--dil-color-muted-text)]">
                    {doc.props.length} props · {doc.controls.length}{" "}
                    {doc.controls.length === 1 ? "control" : "controls"}
                  </span>
                  <span
                    className="font-semibold text-[var(--dil-color-primary-text)] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  >
                    {t.docsLinkLabel} &rarr;
                  </span>
                </div>
              </Card>
            </a>
          ))}
        </div>
      )}
    </main>
  );
}

export default function ComponentsIndexApp() {
  return (
    <ShowcaseShell activeNav="components">
      <ComponentsIndexInner />
    </ShowcaseShell>
  );
}
