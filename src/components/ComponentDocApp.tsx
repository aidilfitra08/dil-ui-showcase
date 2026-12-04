import { useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Input,
  Label,
  Select,
  Slider,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "dil-ui";

import {
  getAdjacentComponentDocs,
  getComponentDoc,
  type ControlSpec,
  type ControlValue,
  type ControlValues,
} from "../lib/component-docs";
import CodeSnippetCard from "./CodeSnippetCard";
import ComponentPreview from "./ComponentPreview";
import ShowcaseShell from "./ShowcaseShell";

function ControlField({
  control,
  value,
  onChange,
}: {
  control: ControlSpec;
  value: ControlValue;
  onChange: (next: ControlValue) => void;
}) {
  const id = `playground-ctrl-${control.name}`;

  switch (control.type) {
    case "select":
      return (
        <div className="space-y-1.5">
          <Label htmlFor={id}>{control.label}</Label>
          <Select
            id={id}
            value={String(value)}
            onChange={(event) => onChange(event.target.value)}
            options={control.options}
          />
        </div>
      );

    case "boolean":
      return (
        <label
          htmlFor={id}
          className="flex cursor-pointer items-center justify-between gap-3 rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] px-3 py-2.5 text-sm"
        >
          <span className="font-medium text-[var(--dil-color-text)]">
            {control.label}
          </span>
          <Switch
            id={id}
            checked={Boolean(value)}
            onChange={(event) => onChange(event.target.checked)}
          />
        </label>
      );

    case "text":
      return (
        <div className="space-y-1.5">
          <Label htmlFor={id}>{control.label}</Label>
          <Input
            id={id}
            value={String(value)}
            placeholder={control.placeholder}
            onChange={(event) => onChange(event.target.value)}
          />
        </div>
      );

    case "range":
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <Label htmlFor={id}>{control.label}</Label>
            <span className="showcase-mono font-bold text-[var(--dil-color-primary-text)]">
              {Number(value)}
            </span>
          </div>
          <Slider
            id={id}
            aria-label={control.label}
            min={control.min}
            max={control.max}
            step={control.step ?? 1}
            value={[Number(value)]}
            onValueChange={(next) => {
              if (typeof next[0] === "number") onChange(next[0]);
            }}
          />
        </div>
      );
  }
}

export default function ComponentDocApp({ slug }: { slug: string }) {
  const doc = getComponentDoc(slug);
  const [values, setValues] = useState<ControlValues>(() => ({
    ...(doc?.defaultValues ?? {}),
  }));
  const [copiedImport, setCopiedImport] = useState(false);

  if (!doc) {
    return (
      <ShowcaseShell activeNav="components">
        <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <Alert variant="danger" title="Component not found">
            No API reference entry exists for &quot;{slug}&quot;.
          </Alert>
        </main>
      </ShowcaseShell>
    );
  }

  const importStatement = `import { ${doc.imports.join(", ")} } from "dil-ui";`;
  const liveSnippet = doc.buildSnippet(values);
  const { previous, next } = getAdjacentComponentDocs(doc.slug);

  const handleControlChange = (name: string, nextValue: ControlValue) => {
    setValues((prev) => ({ ...prev, [name]: nextValue }));
  };

  const handleReset = () => {
    setValues({ ...doc.defaultValues });
  };

  const handleCopyImport = async () => {
    try {
      await navigator.clipboard.writeText(importStatement);
      setCopiedImport(true);
      setTimeout(() => setCopiedImport(false), 2000);
    } catch {
      setCopiedImport(false);
    }
  };

  return (
    <ShowcaseShell activeNav="components">
      <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 md:py-14">
        {/* Breadcrumb + Heading */}
        <section className="space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[var(--dil-color-muted-text)]"
          >
            <a
              href="/"
              className="font-semibold text-[var(--dil-color-primary-text)] underline-offset-4 hover:underline"
            >
              Overview
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/components"
              className="font-semibold text-[var(--dil-color-primary-text)] underline-offset-4 hover:underline"
            >
              Components
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[var(--dil-color-text)]">
              {doc.name}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">{doc.category}</Badge>
            <Badge variant="outline">dil-ui@1.1.0</Badge>
          </div>

          <h1 className="showcase-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {doc.name}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--dil-color-muted-text)]">
            {doc.summary}
          </p>

          <div className="showcase-mono inline-flex max-w-full flex-wrap items-center gap-3 rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] px-3.5 py-2 text-xs sm:text-sm">
            <code className="break-all text-[var(--dil-color-text)]">
              {importStatement}
            </code>
            <Button
              type="button"
              size="xs"
              variant={copiedImport ? "success" : "outline"}
              onClick={handleCopyImport}
            >
              {copiedImport ? "Copied!" : "Copy import"}
            </Button>
          </div>
        </section>

        {/* Live Interactive Playground */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="showcase-heading text-xl font-bold sm:text-2xl">
              Interactive Playground
            </h2>
            <Button type="button" variant="outline" size="xs" onClick={handleReset}>
              Reset props
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
            <Card
              padding="lg"
              className="flex min-h-60 min-w-0 items-center justify-center bg-[var(--dil-color-surface-subtle)]"
            >
              <ComponentPreview
                slug={doc.slug}
                values={values}
                onControlChange={handleControlChange}
              />
            </Card>

            <Card padding="lg" className="min-w-0 space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--dil-color-border)] pb-2.5">
                <h3 className="showcase-heading text-sm font-bold uppercase tracking-wider text-[var(--dil-color-muted-text)]">
                  Prop Controls
                </h3>
                <Badge variant="outline" className="text-[10px]">
                  Live Sync
                </Badge>
              </div>
              <div className="space-y-4">
                {doc.controls.map((control) => (
                  <ControlField
                    key={control.name}
                    control={control}
                    value={values[control.name] ?? ""}
                    onChange={(nextValue) =>
                      handleControlChange(control.name, nextValue)
                    }
                  />
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* Copyable Live TSX Snippet */}
        <section className="space-y-3">
          <h2 className="showcase-heading text-xl font-bold sm:text-2xl">
            Copyable TSX Snippet
          </h2>
          <CodeSnippetCard title={`${doc.name} Example`} code={liveSnippet} />
        </section>

        {/* API Props Table */}
        <section className="space-y-4">
          <h2 className="showcase-heading text-xl font-bold sm:text-2xl">
            API Reference
          </h2>
          <Card padding="none" className="min-w-0 overflow-hidden">
            <div className="overflow-x-auto">
              <Table className="w-full min-w-[36rem]">
                <TableHeader>
                  <TableRow>
                    <TableHead>Prop</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Default</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {doc.props.map((prop) => (
                    <TableRow key={prop.name}>
                      <TableCell className="showcase-mono font-semibold text-[var(--dil-color-primary-text)] whitespace-nowrap">
                        {prop.name}
                        {prop.required ? (
                          <span className="ml-1 text-[var(--dil-color-danger-text)]">
                            *
                          </span>
                        ) : null}
                      </TableCell>
                      <TableCell className="showcase-mono text-xs text-[var(--dil-color-text)]">
                        {prop.type}
                      </TableCell>
                      <TableCell className="showcase-mono text-xs text-[var(--dil-color-muted-text)] whitespace-nowrap">
                        {prop.defaultValue ?? "—"}
                      </TableCell>
                      <TableCell className="text-sm text-[var(--dil-color-muted-text)]">
                        {prop.description}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </section>

        {/* Accessibility & Usage Notes */}
        {doc.notes.length > 0 ? (
          <section className="space-y-3">
            <h2 className="showcase-heading text-xl font-bold sm:text-2xl">
              Accessibility &amp; Usage Notes
            </h2>
            <Alert variant="info" title="Best practices">
              <ul className="m-0 list-disc space-y-1.5 pl-4 text-sm">
                {doc.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </Alert>
          </section>
        ) : null}

        {/* Prev / Next Component Pagination */}
        <nav
          aria-label="Component pagination"
          className="grid gap-4 border-t border-[var(--dil-color-border)] pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <a
              href={`/components/${previous.slug}`}
              className="group block h-full cursor-pointer rounded-[var(--dil-radius-md)] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
            >
              <Card
                padding="md"
                className="flex h-full cursor-pointer flex-col gap-1 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[var(--dil-color-primary)] motion-reduce:transition-none"
              >
                <span className="text-xs text-[var(--dil-color-muted-text)]">
                  &larr; Previous component
                </span>
                <span className="showcase-heading text-base font-bold text-[var(--dil-color-text)] group-hover:text-[var(--dil-color-primary-text)]">
                  {previous.name}
                </span>
              </Card>
            </a>
          ) : (
            <div />
          )}

          {next ? (
            <a
              href={`/components/${next.slug}`}
              className="group block h-full cursor-pointer rounded-[var(--dil-radius-md)] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
            >
              <Card
                padding="md"
                className="flex h-full cursor-pointer flex-col items-end gap-1 text-right transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[var(--dil-color-primary)] motion-reduce:transition-none"
              >
                <span className="text-xs text-[var(--dil-color-muted-text)]">
                  Next component &rarr;
                </span>
                <span className="showcase-heading text-base font-bold text-[var(--dil-color-text)] group-hover:text-[var(--dil-color-primary-text)]">
                  {next.name}
                </span>
              </Card>
            </a>
          ) : null}
        </nav>
      </main>
    </ShowcaseShell>
  );
}
