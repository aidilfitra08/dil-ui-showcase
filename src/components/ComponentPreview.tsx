import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Badge,
  Button,
  Card,
  DataTable,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  FileInput,
  IconButton,
  Input,
  Label,
  MediaCarousel,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  Select,
  Slider,
  Spinner,
  Terminal,
  Timeline,
  TimelineItem,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Typewriter,
  type AlertVariant,
  type BadgeVariant,
  type ButtonSize,
  type ButtonVariant,
  type CardPadding,
  type DataTableSort,
  type IconButtonSize,
  type IconButtonVariant,
  type MediaCarouselItem,
  type PopoverAlign,
  type PopoverSide,
  type ProgressSize,
  type SpinnerSize,
  type TerminalLine,
} from "dil-ui";

import type { ControlValues } from "../lib/component-docs";
import ComponentPreviewExtra from "./ComponentPreviewExtra";

const PREVIEW_SLIDES: MediaCarouselItem[] = [
  {
    id: "presets",
    src: "/slides/slide-1.svg",
    alt: "Four built-in dil-ui presets",
    caption: "Four built-in theme presets with light, dark, and system modes.",
  },
  {
    id: "isolation",
    src: "/slides/slide-2.svg",
    alt: "Scoped CSS isolation",
    caption: "Scoped CSS (:where(.dil-ui-scope)) leaves host styles untouched.",
  },
  {
    id: "contrast",
    src: "/slides/slide-3.svg",
    alt: "WCAG AA contrast verification",
    caption: "Automated >= 4.5:1 WCAG AA contrast across every preset.",
  },
];

const INITIAL_TABLE_ROWS = [
  { preset: "editorial", contrast: "AA >= 4.5:1", status: "Stable" },
  { preset: "neobrutalism", contrast: "AA >= 4.5:1", status: "Stable" },
  { preset: "glassmorphism", contrast: "AA >= 4.5:1", status: "Stable" },
  { preset: "retroterminal", contrast: "AA >= 4.5:1", status: "Stable" },
];

const INITIAL_TERMINAL_LINES: TerminalLine[] = [
  { id: 1, type: "system", text: "dil-ui@1.0.0 interactive preview" },
  { id: 2, type: "output", text: 'Enter any command (try "help" or "clear").' },
];

export default function ComponentPreview({
  slug,
  values,
  onControlChange,
}: {
  slug: string;
  values: ControlValues;
  onControlChange: (name: string, value: string | boolean | number) => void;
}) {
  const [sort, setSort] = useState<DataTableSort>({
    column: "preset",
    direction: "ascending",
  });
  const [terminalCommand, setTerminalCommand] = useState("");
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>(
    INITIAL_TERMINAL_LINES,
  );
  const [terminalCounter, setTerminalCounter] = useState(3);
  const [replayKey, setReplayKey] = useState(0);
  const [selectValue, setSelectValue] = useState("editorial");

  switch (slug) {
    case "button":
      return (
        <Button
          type="button"
          variant={String(values.variant) as ButtonVariant}
          size={String(values.size) as ButtonSize}
          disabled={Boolean(values.disabled)}
        >
          {String(values.label || "Deploy Release")}
        </Button>
      );

    case "icon-button":
      return (
        <IconButton
          type="button"
          variant={String(values.variant) as IconButtonVariant}
          size={String(values.size) as IconButtonSize}
          aria-label={String(values.ariaLabel || "Add item")}
          disabled={Boolean(values.disabled)}
        >
          +
        </IconButton>
      );

    case "card":
      return (
        <Card
          padding={String(values.padding) as CardPadding}
          className="w-full max-w-md space-y-2"
        >
          <p className="showcase-heading text-base font-bold">Release Summary</p>
          <p className="text-sm text-[var(--dil-color-muted-text)]">
            Tokens, radius, shadow, and backdrop blur adapt automatically to the
            active preset.
          </p>
        </Card>
      );

    case "badge":
      return (
        <Badge variant={String(values.variant) as BadgeVariant}>
          {String(values.label || "Healthy")}
        </Badge>
      );

    case "media-carousel":
      return (
        <div className="w-full max-w-lg">
          <MediaCarousel
            items={PREVIEW_SLIDES}
            label="Component documentation carousel preview"
            loop={Boolean(values.loop)}
            showIndicators={Boolean(values.showIndicators)}
            showCounter={Boolean(values.showCounter)}
            imageClassName="h-56 object-cover"
          />
        </div>
      );

    case "table": {
      const sortedRows = [...INITIAL_TABLE_ROWS].sort((a, b) => {
        const key = sort.column as keyof (typeof INITIAL_TABLE_ROWS)[number];
        const cmp = String(a[key] ?? "").localeCompare(String(b[key] ?? ""));
        return sort.direction === "ascending" ? cmp : -cmp;
      });
      return (
        <div className="w-full overflow-x-auto">
          <DataTable
            header={[
              { key: "preset", label: "Preset", sortable: true },
              { key: "contrast", label: "Contrast", sortable: true },
              { key: "status", label: "Status", sortable: true },
            ]}
            data={sortedRows}
            striped={Boolean(values.striped)}
            sortable={Boolean(values.sortable)}
            isLoading={Boolean(values.isLoading)}
            sort={sort}
            onSortChange={setSort}
          />
        </div>
      );
    }

    case "timeline": {
      const cardMode = Boolean(values.card);
      return (
        <div className="w-full max-w-md">
          <Timeline
            variant={String(values.variant) as "activity" | "stepper"}
            connector={Boolean(values.connector)}
          >
            <TimelineItem
              status="completed"
              title="Design tokens"
              timestamp="Step 1"
              description="Verified >= 4.5:1 WCAG AA contrast pairs."
              card={cardMode}
            />
            <TimelineItem
              status="active"
              title="Component docs"
              timestamp="Step 2"
              description="Live interactive playground and prop tables."
              card={cardMode}
            />
            <TimelineItem
              status="queued"
              title="Publish release"
              timestamp="Step 3"
              description="Distribute ESM, CJS, CSS, and llms.txt."
              card={cardMode}
            />
          </Timeline>
        </div>
      );
    }

    case "alert":
      return (
        <div className="w-full max-w-lg">
          <Alert
            variant={String(values.variant) as AlertVariant}
            title={String(values.title || "") || undefined}
          >
            {String(
              values.message ||
                "Import dil-ui/styles.css once at your application root.",
            )}
          </Alert>
        </div>
      );

    case "progress":
      return (
        <div className="w-full max-w-md">
          <Progress
            value={Number(values.value)}
            max={100}
            size={String(values.size) as ProgressSize}
            label={String(values.label || "") || undefined}
            showValue={Boolean(values.showValue)}
          />
        </div>
      );

    case "spinner":
      return (
        <div className="flex items-center gap-3">
          <Spinner
            size={String(values.size) as SpinnerSize}
            label={String(values.label || "Loading...")}
          />
          <span className="text-sm text-[var(--dil-color-muted-text)]">
            {String(values.label || "Loading...")}
          </span>
        </div>
      );

    case "input":
      return (
        <div className="w-full max-w-sm space-y-1.5">
          <Label htmlFor="doc-preview-input">Work Email</Label>
          <Input
            id="doc-preview-input"
            type="email"
            placeholder={String(values.placeholder || "you@example.com")}
            invalid={Boolean(values.invalid)}
            errorMessage={
              values.invalid ? String(values.errorMessage || "") : undefined
            }
            disabled={Boolean(values.disabled)}
          />
        </div>
      );

    case "select":
      return (
        <div className="w-full max-w-sm space-y-1.5">
          <Label htmlFor="doc-preview-select">Theme Preset</Label>
          <Select
            id="doc-preview-select"
            value={selectValue}
            onChange={(event) => setSelectValue(event.target.value)}
            options={["editorial", "neobrutalism", "glassmorphism", "retroterminal"]}
            disabled={Boolean(values.disabled)}
          />
        </div>
      );

    case "slider":
      return (
        <div className="w-full max-w-sm space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--dil-color-text)]">
              Threshold
            </span>
            <span className="showcase-mono font-bold text-[var(--dil-color-primary-text)]">
              {Number(values.value)}%
            </span>
          </div>
          <Slider
            aria-label="Threshold"
            min={0}
            max={100}
            step={Number(values.step) || 1}
            value={[Number(values.value)]}
            disabled={Boolean(values.disabled)}
            onValueChange={(next) => {
              if (typeof next[0] === "number") {
                onControlChange("value", next[0]);
              }
            }}
          />
        </div>
      );

    case "file-input":
      return (
        <div className="w-full max-w-md">
          <FileInput
            label="Upload release assets"
            multiple={Boolean(values.multiple)}
            maxFiles={Number(values.maxFiles) || 2}
            showPreview={Boolean(values.showPreview)}
            invalid={Boolean(values.invalid)}
            errorMessage={
              values.invalid ? "Please attach at least one asset." : undefined
            }
            helperText={`Enforces up to ${Number(values.maxFiles) || 2} file(s).`}
          />
        </div>
      );

    case "accordion":
      return values.type === "multiple" ? (
        <div className="w-full max-w-md">
          <Accordion key="multiple" type="multiple" defaultValue={["a"]}>
            <AccordionItem value="a">
              <AccordionTrigger>Scoped styles</AccordionTrigger>
              <AccordionContent>
                dil-ui scopes CSS under :where(.dil-ui-scope) so host styles stay
                intact.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>SSR tokens</AccordionTrigger>
              <AccordionContent>
                ThemeProvider outputs CSS variables in initial server HTML.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      ) : (
        <div className="w-full max-w-md">
          <Accordion
            key={`single-${String(values.collapsible)}`}
            type="single"
            collapsible={Boolean(values.collapsible)}
            defaultValue="a"
          >
            <AccordionItem value="a">
              <AccordionTrigger>Scoped styles</AccordionTrigger>
              <AccordionContent>
                dil-ui scopes CSS under :where(.dil-ui-scope) so host styles stay
                intact.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>SSR tokens</AccordionTrigger>
              <AccordionContent>
                ThemeProvider outputs CSS variables in initial server HTML.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      );

    case "dialog":
      return (
        <Dialog closeOnOverlayClick={Boolean(values.closeOnOverlayClick)}>
          <DialogTrigger asChild>
            <Button type="button" variant="primary">
              Open Dialog
            </Button>
          </DialogTrigger>
          <DialogContent showClose={Boolean(values.showClose)}>
            <DialogTitle>Confirm Action</DialogTitle>
            <DialogDescription>
              Portals render via ThemedPortal so active theme tokens and focus
              restoration work automatically.
            </DialogDescription>
            <div className="mt-5 flex justify-end gap-2">
              <DialogClose asChild>
                <Button type="button" variant="outline" size="sm">
                  Done
                </Button>
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      );

    case "popover":
      return (
        <Popover>
          <PopoverTrigger asChild>
            <Button type="button" variant="outline">
              Open Popover
            </Button>
          </PopoverTrigger>
          <PopoverContent
            side={String(values.side) as PopoverSide}
            align={String(values.align) as PopoverAlign}
            className="w-60 space-y-1 text-xs"
          >
            <p className="font-bold text-[var(--dil-color-text)]">
              Anchored Overlay
            </p>
            <p className="text-[var(--dil-color-muted-text)]">
              Side: {String(values.side)} · Align: {String(values.align)}
            </p>
          </PopoverContent>
        </Popover>
      );

    case "tooltip":
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button type="button" variant="ghost">
              Hover or focus
            </Button>
          </TooltipTrigger>
          <TooltipContent side={String(values.side) as PopoverSide}>
            {String(values.text || "Press Ctrl+K to search")}
          </TooltipContent>
        </Tooltip>
      );

    case "terminal":
      return (
        <div className="w-full max-w-lg">
          <Terminal
            terminalTitle={String(values.terminalTitle || "dil-ui@docs:~$")}
            lines={terminalLines}
            showInput={Boolean(values.showInput)}
            followOutput={Boolean(values.followOutput)}
            command={terminalCommand}
            onCommandChange={setTerminalCommand}
            onCommandSubmit={(cmd) => {
              const trimmed = cmd.trim();
              if (!trimmed) return;
              if (trimmed.toLowerCase() === "clear") {
                setTerminalLines(INITIAL_TERMINAL_LINES);
              } else {
                const id = terminalCounter;
                setTerminalCounter((prev) => prev + 2);
                const reply =
                  trimmed.toLowerCase() === "help"
                    ? "Commands: help, clear, or any custom echo."
                    : `Executed "${trimmed}"`;
                setTerminalLines((prev) => [
                  ...prev,
                  { id, type: "command", text: trimmed },
                  { id: id + 1, type: "output", text: reply },
                ]);
              }
              setTerminalCommand("");
            }}
            placeholder='Try "help" or "clear"'
            maxHeight={220}
          />
        </div>
      );

    case "typewriter":
      return (
        <div className="flex flex-col items-center gap-3">
          <div className="showcase-mono text-xl font-bold text-[var(--dil-color-primary-text)]">
            <Typewriter
              key={`${replayKey}-${String(values.text)}-${Number(values.duration)}`}
              text={String(values.text || "dil-ui@1.0.0 ready")}
              duration={Number(values.duration) || 2400}
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => setReplayKey((prev) => prev + 1)}
          >
            Replay animation
          </Button>
        </div>
      );

    default:
      return <ComponentPreviewExtra slug={slug} values={values} />;
  }
}
