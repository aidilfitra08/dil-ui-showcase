import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Combobox,
  DatePicker,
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
  MultiSelect,
  NeoNavbar,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RichTextEditor,
  Select,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Terminal,
  TextArea,
  ThemeProvider,
  ThemeScope,
  Timeline,
  TimelineItem,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Typewriter,
  useTheme,
  type MediaCarouselItem,
  type NeoNavbarItem,
  type TerminalLine,
} from "dil-ui";

import {
  COMPONENT_DOCS,
} from "../lib/component-docs";
import {
  MODE_OPTIONS,
  PRESET_META,
  evaluateTerminalCommand,
  type ModeOption,
  type PresetId,
} from "../lib/showcase-data";
import {
  LocaleToggle,
  usePersistedLocale,
  usePersistedTheme,
} from "./ShowcaseShell";

const CAROUSEL_SLIDES: MediaCarouselItem[] = [
  {
    id: "tokens",
    src: "/slides/slide-1.svg",
    alt: "Four built-in dil-ui theme presets: editorial, neobrutalism, glassmorphism, retroterminal",
    caption: "Four built-in theme presets with light, dark, and system color modes.",
  },
  {
    id: "isolation",
    src: "/slides/slide-2.svg",
    alt: "Scoped CSS isolation inside Astro, Next.js, and Vite host applications",
    caption: "Component-scoped CSS (:where(.dil-ui-scope)) leaves host styles untouched.",
  },
  {
    id: "a11y",
    src: "/slides/slide-3.svg",
    alt: "WCAG AA 4.5:1 automated contrast and keyboard accessibility",
    caption: "Automated ≥4.5:1 WCAG AA contrast, keyboard navigation, and SSR token output.",
  },
];

const INITIAL_TERMINAL_LINES: TerminalLine[] = [
  { id: 1, type: "system", text: "dil-ui@1.2.0 interactive console (Astro 5 + React 19)" },
  { id: 2, type: "output", text: 'Type "help", "presets", "theme", "version", or "clear".' },
];

function ShowcaseInner({
  preset,
  mode,
  onPresetChange,
  onModeChange,
}: {
  preset: PresetId;
  mode: ModeOption;
  onPresetChange: (next: PresetId) => void;
  onModeChange: (next: ModeOption) => void;
}) {
  const { resolvedMode, tokens } = useTheme();
  const { locale, setLocale, t } = usePersistedLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [carouselLoop, setCarouselLoop] = useState(true);
  const [sliderValue, setSliderValue] = useState<number[]>([68]);
  const [selectedFramework, setSelectedFramework] = useState("Astro 5 + React 19");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [strictContrast, setStrictContrast] = useState(true);
  const [comboFramework, setComboFramework] = useState("Astro 5");
  const [releaseDate, setReleaseDate] = useState("2026-12-04");
  const [richNotes, setRichNotes] = useState(
    "Ship **safe** *formatted* copy with `dil-ui@1.1.0` and [API docs](/components/rich-text).",
  );
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>(
    INITIAL_TERMINAL_LINES,
  );
  const [lineCounter, setLineCounter] = useState(3);

  useEffect(() => {
    document.documentElement.dataset.dilTheme = preset;
    document.documentElement.dataset.dilMode = resolvedMode;
    document.documentElement.style.colorScheme = resolvedMode;
    document.body.style.backgroundColor = tokens.colors.background;
    document.body.style.color = tokens.colors.text;
  }, [preset, resolvedMode, tokens]);

  const navItems: NeoNavbarItem[] = [
    { href: "#tokens", label: t.navTokens },
    { href: "#actions", label: t.navActions },
    { href: "#media", label: t.navMedia },
    { href: "#forms", label: t.navForms },
    { href: "#overlays", label: t.navOverlays },
    { href: "#effects", label: t.navEffects },
    { href: "/components", label: t.navApiDocs },
    { href: "/isolation", label: t.navIsolation },
  ];

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText("npm install dil-ui");
      setCopiedInstall(true);
      setTimeout(() => setCopiedInstall(false), 2000);
    } catch {
      setCopiedInstall(false);
    }
  };

  const handleTerminalSubmit = (command: string) => {
    const trimmed = command.trim();
    if (!trimmed) return;
    const result = evaluateTerminalCommand(trimmed, preset, resolvedMode);
    if (result.clear) {
      setTerminalLines(INITIAL_TERMINAL_LINES);
    } else {
      const nextId = lineCounter;
      setLineCounter((prev) => prev + 2);
      setTerminalLines((prev) => [
        ...prev,
        { id: nextId, type: "command", text: trimmed },
        { id: nextId + 1, type: "output", text: result.output },
      ]);
    }
    setTerminalInput("");
  };

  const nestedPreset: PresetId =
    preset === "retroterminal" ? "editorial" : "retroterminal";

  const colorSwatches = [
    { name: "primary", value: tokens.colors.primary },
    { name: "secondary", value: tokens.colors.secondary },
    { name: "background", value: tokens.colors.background },
    { name: "surface", value: tokens.colors.surface },
    { name: "success", value: tokens.colors.success },
    { name: "warning", value: tokens.colors.warning },
    { name: "danger", value: tokens.colors.danger },
    { name: "info", value: tokens.colors.info },
  ];

  return (
    <div className="showcase-shell">
      <header className="sticky top-0 z-40 border-b border-[var(--dil-color-border)] bg-[var(--dil-color-overlay)] backdrop-blur-md">
        <NeoNavbar
          brand={
            <a
              href="#top"
              className="showcase-mono inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[var(--dil-color-text)] no-underline"
            >
              <span className="rounded-[var(--dil-radius-xs)] bg-[var(--dil-color-primary)] px-2 py-0.5 text-sm text-[var(--dil-color-primary-foreground)]">
                dil-ui
              </span>
              <span className="text-xs font-medium text-[var(--dil-color-muted-text)]">
                v1.2.0
              </span>
            </a>
          }
          items={navItems}
          actions={
            <LocaleToggle
              locale={locale}
              onChange={setLocale}
              label={t.languageLabel}
            />
          }
          menuLabel="Toggle navigation menu"
          menuOpen={menuOpen}
          onMenuOpenChange={setMenuOpen}
          className="mx-auto max-w-6xl px-4 sm:px-6"
        />
      </header>

      <main id="top" className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 md:py-16">
        {/* Hero + Live Theme Switcher */}
        <section className="space-y-8">
          <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
            <div className="min-w-0 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary">dil-ui@1.2.0</Badge>
                <Badge variant="success">6 WCAG AA Presets</Badge>
                <Badge variant="outline">EN / ID i18n</Badge>
              </div>
              <h1 className="showcase-heading text-4xl font-bold tracking-tight sm:text-5xl">
                {t.heroTitle}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[var(--dil-color-muted-text)] sm:text-lg">
                {t.heroSubtitlePrefix}{" "}
                <code className="showcase-mono rounded bg-[var(--dil-color-surface-subtle)] px-1.5 py-0.5 text-sm text-[var(--dil-color-text)]">
                  dil-ui@1.2.0
                </code>{" "}
                {t.heroSubtitleSuffix}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="showcase-mono inline-flex max-w-full flex-wrap items-center gap-3 rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] px-4 py-2 text-sm shadow-[var(--dil-shadow-xs)]">
                  <span className="text-[var(--dil-color-primary-text)]">$</span>
                  <span>npm install dil-ui</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={handleCopyInstall}
                  >
                    {copiedInstall ? t.copiedLabel : t.copyLabel}
                  </Button>
                </div>
                <Button as="a" href="/components" variant="primary" size="md">
                  {t.heroBrowseDocs} ({COMPONENT_DOCS.length})
                </Button>
                <Button as="a" href="/isolation" variant="outline" size="md">
                  {t.heroInspectIsolation}
                </Button>
              </div>
            </div>

            <Card padding="lg" className="min-w-0 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="showcase-heading text-lg font-bold">
                  {t.themeControlsTitle}
                </h2>
                <Badge variant="secondary">
                  {preset} · {resolvedMode}
                </Badge>
              </div>

              <div className="space-y-2">
                <Label htmlFor="showcase-preset-select">{t.themePresetLabel}</Label>
                <Select
                  id="showcase-preset-select"
                  aria-label={t.themePresetLabel}
                  value={preset}
                  onChange={(event) =>
                    onPresetChange(event.target.value as PresetId)
                  }
                >
                  {PRESET_META.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label} ({item.vibe})
                    </option>
                  ))}
                </Select>
              </div>

              <div className="space-y-2">
                <span className="block text-sm font-medium text-[var(--dil-color-text)]">
                  {t.colorModeLabel}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {MODE_OPTIONS.map((option) => (
                    <Button
                      key={option}
                      type="button"
                      size="sm"
                      variant={mode === option ? "primary" : "outline"}
                      aria-pressed={mode === option}
                      onClick={() => onModeChange(option)}
                    >
                      {option === "system"
                        ? t.modeSystem
                        : option === "light"
                          ? t.modeLight
                          : t.modeDark}
                    </Button>
                  ))}
                </div>
              </div>

              <p className="border-t border-[var(--dil-color-border)] pt-3 text-xs leading-relaxed text-[var(--dil-color-muted-text)]">
                {PRESET_META.find((item) => item.id === preset)?.tagline}
              </p>
            </Card>
          </div>
        </section>

        {/* Section 1: Tokens & Nested ThemeScope */}
        <section id="tokens" className="scroll-mt-24 space-y-6">
          <div className="space-y-1">
            <p className="showcase-mono text-xs font-semibold uppercase tracking-widest text-[var(--dil-color-primary-text)]">
              01 · Theme Tokens &amp; Scoping
            </p>
            <h2 className="showcase-heading text-2xl font-bold sm:text-3xl">
              Live CSS Tokens &amp; Nested ThemeScope
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Card padding="lg" className="min-w-0 space-y-4">
              <h3 className="showcase-heading text-base font-bold">
                Active Palette ({preset} · {resolvedMode})
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {colorSwatches.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-2.5"
                  >
                    <div
                      className="mb-2 h-10 w-full rounded-[var(--dil-radius-xs)] border border-[var(--dil-color-border)]"
                      style={{ backgroundColor: swatch.value }}
                    />
                    <p className="showcase-mono text-xs font-bold">
                      {swatch.name}
                    </p>
                    <p className="showcase-mono truncate text-[11px] text-[var(--dil-color-muted-text)]">
                      {swatch.value}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            <ThemeScope theme={nestedPreset} mode="dark" className="min-w-0">
              <Card padding="lg" className="flex h-full flex-col justify-between gap-4">
                <div className="space-y-2">
                  <Badge variant="primary">Nested ThemeScope</Badge>
                  <h3 className="showcase-heading text-lg font-bold">
                    Isolated &quot;{nestedPreset}&quot; (dark) inside &quot;{preset}&quot;
                  </h3>
                  <p className="text-sm text-[var(--dil-color-muted-text)]">
                    Components inside{" "}
                    <code className="showcase-mono">&lt;ThemeScope&gt;</code> resolve
                    their own tokens without mutating the outer provider.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" size="sm" variant="primary">
                    Scoped Primary
                  </Button>
                  <Badge variant="success">Isolated</Badge>
                </div>
              </Card>
            </ThemeScope>
          </div>
        </section>

        {/* Section 2: Actions, Badges, Alerts */}
        <section id="actions" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="showcase-mono text-xs font-semibold uppercase tracking-widest text-[var(--dil-color-primary-text)]">
                02 · Actions &amp; Semantic Status
              </p>
              <h2 className="showcase-heading text-2xl font-bold sm:text-3xl">
                Button, IconButton, Badge &amp; Alert
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button as="a" href="/components/button" variant="outline" size="xs">
                Button API &rarr;
              </Button>
              <Button as="a" href="/components/badge" variant="outline" size="xs">
                Badge API &rarr;
              </Button>
              <Button as="a" href="/components/alert" variant="outline" size="xs">
                Alert API &rarr;
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card padding="lg" className="min-w-0 space-y-5">
              <div className="space-y-2">
                <h3 className="showcase-heading text-base font-bold">
                  Buttons &amp; IconButtons
                </h3>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button type="button" variant="primary" size="sm">Primary</Button>
                  <Button type="button" variant="secondary" size="sm">Secondary</Button>
                  <Button type="button" variant="outline" size="sm">Outline</Button>
                  <Button type="button" variant="ghost" size="sm">Ghost</Button>
                  <Button type="button" variant="success" size="sm">Success</Button>
                  <Button type="button" variant="warning" size="sm">Warning</Button>
                  <Button type="button" variant="danger" size="sm">Danger</Button>
                  <Button type="button" variant="terminal" size="sm">Terminal</Button>
                  <IconButton type="button" size="sm" aria-label="Add item">
                    +
                  </IconButton>
                  <IconButton
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-label="Remove item"
                  >
                    −
                  </IconButton>
                </div>
              </div>

              <div className="space-y-2 border-t border-[var(--dil-color-border)] pt-4">
                <h3 className="showcase-heading text-base font-bold">
                  Badge Variants (Semantic Status)
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary">Primary</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="success">Healthy</Badge>
                  <Badge variant="warning">Degraded</Badge>
                  <Badge variant="danger">Offline</Badge>
                </div>
              </div>
            </Card>

            <Card padding="lg" className="space-y-3">
              <h3 className="showcase-heading text-base font-bold">
                Alert Banners (Auto ARIA Roles)
              </h3>
              <Alert variant="info" title="Info · role=status">
                Informational status updates render with polite announcement semantics.
              </Alert>
              <Alert variant="success" title="Success · role=status">
                dil-ui@1.1.0 installed cleanly from npm with full TypeScript types.
              </Alert>
              <Alert variant="warning" title="Warning · role=alert">
                Remember to import dil-ui/styles.css once in your root layout.
              </Alert>
              <Alert variant="danger" title="Danger · role=alert">
                Validation failure banners maintain ≥ 4.5:1 contrast in every preset.
              </Alert>
            </Card>
          </div>
        </section>

        {/* Section 3: MediaCarousel, Accordion, Timeline */}
        <section id="media" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="showcase-mono text-xs font-semibold uppercase tracking-widest text-[var(--dil-color-primary-text)]">
                03 · Media &amp; Data Display
              </p>
              <h2 className="showcase-heading text-2xl font-bold sm:text-3xl">
                MediaCarousel, Accordion &amp; Timeline
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button as="a" href="/components/media-carousel" variant="outline" size="xs">
                MediaCarousel API &rarr;
              </Button>
              <Button as="a" href="/components/accordion" variant="outline" size="xs">
                Accordion API &rarr;
              </Button>
              <Button as="a" href="/components/timeline" variant="outline" size="xs">
                Timeline API &rarr;
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <Card padding="lg" className="min-w-0 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="showcase-heading text-base font-bold">
                  MediaCarousel (Keyboard &amp; Touch)
                </h3>
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--dil-color-muted-text)]">
                  <Switch
                    checked={carouselLoop}
                    onChange={(event) => setCarouselLoop(event.target.checked)}
                    aria-label="Loop slides"
                  />
                  <span>Loop slides</span>
                </label>
              </div>
              <MediaCarousel
                items={CAROUSEL_SLIDES}
                label="dil-ui architecture highlights"
                loop={carouselLoop}
                showCounter
                imageClassName="h-64 sm:h-72 object-cover"
              />
            </Card>

            <div className="min-w-0 space-y-6">
              <Card padding="lg" className="min-w-0 space-y-3">
                <h3 className="showcase-heading text-base font-bold">
                  Accordion FAQ
                </h3>
                <Accordion type="single" collapsible defaultValue="ssr">
                  <AccordionItem value="ssr">
                    <AccordionTrigger>
                      Does dil-ui support Astro SSR + React islands?
                    </AccordionTrigger>
                    <AccordionContent>
                      Yes. ThemeProvider emits full CSS custom properties in server
                      HTML, and interactive components hydrate cleanly in islands.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="css">
                    <AccordionTrigger>
                      Will dil-ui/styles.css reset my host page styles?
                    </AccordionTrigger>
                    <AccordionContent>
                      No. All Tailwind utilities and custom properties are scoped to
                      component trees using :where(.dil-ui-scope).
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="themes">
                    <AccordionTrigger>
                      Can I customize or create my own theme preset?
                    </AccordionTrigger>
                    <AccordionContent>
                      Pass any Theme object to ThemeProvider or extend an existing
                      preset from themeRegistry.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>

              <Card padding="lg" className="space-y-3">
                <h3 className="showcase-heading text-base font-bold">
                  Release Roadmap Timeline
                </h3>
                <Timeline>
                  <TimelineItem
                    status="completed"
                    title="0.2.0 — Stable Tokens & Next.js Production"
                    timestamp="Nov 2026"
                    description="Scoped CSS, WCAG AA text tokens, Alert, and live portfolio rollout."
                  />
                  <TimelineItem
                    status="completed"
                    title="0.3.0 — Editorial Preset, Semantic Badges & MediaCarousel"
                    timestamp="Dec 2026"
                    description="Added editorial preset, semantic Badge variants, and MediaCarousel."
                  />
                  <TimelineItem
                    status="completed"
                    title="1.0.0 — Stable Public API, llms.txt & Multi-Framework Ready"
                    timestamp="Dec 2026"
                    description="Verified in Next.js 16 and Astro 5, shipping AI-readable llms.txt and stable React 19 primitives."
                  />
                  <TimelineItem
                    status="completed"
                    title="1.1.0 — Zero-HTML RichText Suite & Hardened Data Entry Pickers"
                    timestamp="Dec 2026"
                    description="Added RichText, RichTextEditor, pure parser/validator utilities, and hardened all 8 date/time/combobox pickers."
                  />
                  <TimelineItem
                    status="completed"
                    title="1.2.0 — Minimal & Nordic Presets, SurfaceOverlay & Server-Safe Subpath"
                    timestamp="Dec 2026"
                    description="Added 2 new WCAG AA presets (6 total), SurfaceOverlay, Avatar sizing fix, and zero-React dil-ui/rich-text subpath."
                  />
                </Timeline>
              </Card>
            </div>
          </div>
        </section>

        {/* Section 4: Forms & Data Entry */}
        <section id="forms" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="showcase-mono text-xs font-semibold uppercase tracking-widest text-[var(--dil-color-primary-text)]">
                04 · Forms, Rich Text &amp; Data Entry
              </p>
              <h2 className="showcase-heading text-2xl font-bold sm:text-3xl">
                Inputs, RichTextEditor, Combobox, DatePicker &amp; Slider
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button as="a" href="/components/rich-text-editor" variant="outline" size="xs">
                RichTextEditor API &rarr;
              </Button>
              <Button as="a" href="/components/combobox" variant="outline" size="xs">
                Combobox API &rarr;
              </Button>
              <Button as="a" href="/components/date-picker" variant="outline" size="xs">
                DatePicker API &rarr;
              </Button>
            </div>
          </div>

          <Card padding="lg" className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="demo-name">Project Name</Label>
                <Input
                  id="demo-name"
                  defaultValue="dil-ui-showcase"
                  placeholder="Enter project name"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="demo-framework">Target Framework</Label>
                <Select
                  id="demo-framework"
                  value={selectedFramework}
                  onChange={(event) => setSelectedFramework(event.target.value)}
                  options={[
                    "Astro 5 + React 19",
                    "Next.js 16 App Router",
                    "Vite + React 19",
                    "React Router v7",
                  ]}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="demo-notes">Release Notes</Label>
                <TextArea
                  id="demo-notes"
                  rows={3}
                  defaultValue="Running dil-ui@1.1.0 public exports and CSS isolation in Astro."
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="demo-combobox">Combobox</Label>
                  <Combobox
                    id="demo-combobox"
                    options={["Astro 5", "Next.js 16", "Vite 8", "Remix"]}
                    value={comboFramework}
                    onChange={(event) => setComboFramework(event.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="demo-datepicker">DatePicker</Label>
                  <DatePicker
                    id="demo-datepicker"
                    value={releaseDate}
                    onChange={(event) => setReleaseDate(event.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-sm font-medium text-[var(--dil-color-text)]">
                  MultiSelect
                </span>
                <MultiSelect
                  options={["React 19", "TypeScript", "Astro 5", "Tailwind v4"]}
                  defaultValue={["React 19", "Astro 5"]}
                  searchable
                />
              </div>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <Label htmlFor="demo-slider">Readiness Threshold</Label>
                  <span className="showcase-mono font-bold text-[var(--dil-color-primary-text)]">
                    {sliderValue[0]}%
                  </span>
                </div>
                <Slider
                  id="demo-slider"
                  aria-label="Readiness threshold"
                  min={0}
                  max={100}
                  step={1}
                  value={sliderValue}
                  onValueChange={setSliderValue}
                />
                <Progress
                  value={sliderValue[0]}
                  max={100}
                  label="Readiness progress"
                  showValue
                />
              </div>

              <FileInput
                label="Drop release artifacts (max 2 files)"
                multiple
                maxFiles={2}
                helperText="Enforces maxFiles for both picker and drag-and-drop."
              />

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
                  <Switch
                    checked={emailNotifications}
                    onChange={(event) =>
                      setEmailNotifications(event.target.checked)
                    }
                  />
                  <span>Release alerts</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
                  <Checkbox
                    checked={strictContrast}
                    onChange={(event) =>
                      setStrictContrast(event.target.checked)
                    }
                  />
                  <span>Enforce WCAG AA</span>
                </label>
              </div>

              <div className="space-y-1.5 pt-2">
                <Label htmlFor="demo-rich-text">RichTextEditor (Zero-HTML)</Label>
                <RichTextEditor
                  id="demo-rich-text"
                  value={richNotes}
                  onChange={setRichNotes}
                  rows={3}
                  maxLength={300}
                />
              </div>
            </div>
          </Card>
        </section>

        {/* Section 5: Overlays & Feedback */}
        <section id="overlays" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="showcase-mono text-xs font-semibold uppercase tracking-widest text-[var(--dil-color-primary-text)]">
                05 · Portals &amp; Loading States
              </p>
              <h2 className="showcase-heading text-2xl font-bold sm:text-3xl">
                Dialog, Popover, Tooltip, Spinner &amp; Skeleton
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button as="a" href="/components/dialog" variant="outline" size="xs">
                Dialog API &rarr;
              </Button>
              <Button as="a" href="/components/popover" variant="outline" size="xs">
                Popover API &rarr;
              </Button>
              <Button as="a" href="/components/tooltip" variant="outline" size="xs">
                Tooltip API &rarr;
              </Button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card padding="lg" className="space-y-4">
              <h3 className="showcase-heading text-base font-bold">
                Themed Portal Overlays
              </h3>
              <p className="text-sm text-[var(--dil-color-muted-text)]">
                Portals inherit the active{" "}
                <code className="showcase-mono">data-dil-theme</code> and restore
                keyboard focus on Escape.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button type="button" variant="primary" size="sm">
                      Open Dialog
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogTitle>Astro Portal Verification</DialogTitle>
                    <DialogDescription>
                      This Dialog mounts into document.body via ThemedPortal while
                      preserving the active {preset} ({resolvedMode}) tokens.
                    </DialogDescription>
                    <div className="mt-5 flex justify-end gap-2">
                      <DialogClose asChild>
                        <Button type="button" variant="outline" size="sm">
                          Close
                        </Button>
                      </DialogClose>
                    </div>
                  </DialogContent>
                </Dialog>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button type="button" variant="outline" size="sm">
                      Toggle Popover
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 space-y-1.5 text-sm">
                    <p className="font-bold">Consumer Summary</p>
                    <p className="text-xs text-[var(--dil-color-muted-text)]">
                      Framework: {selectedFramework} · Theme: {preset} ({resolvedMode})
                    </p>
                  </PopoverContent>
                </Popover>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button type="button" variant="ghost" size="sm">
                      Hover / Focus Tooltip
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    Accessible tooltip rendered inside ThemedPortal
                  </TooltipContent>
                </Tooltip>
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <h3 className="showcase-heading text-base font-bold">
                Busy Indicators &amp; Skeletons
              </h3>
              <div className="flex items-center gap-4">
                <Spinner size="sm" />
                <Spinner size="md" />
                <Spinner size="lg" />
                <span className="text-sm text-[var(--dil-color-muted-text)]">
                  Theme-colored spinners
                </span>
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </Card>
          </div>
        </section>

        {/* Section 6: Effects */}
        <section id="effects" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="showcase-mono text-xs font-semibold uppercase tracking-widest text-[var(--dil-color-primary-text)]">
                06 · Interactive Effects
              </p>
              <h2 className="showcase-heading text-2xl font-bold sm:text-3xl">
                Terminal &amp; Typewriter
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button as="a" href="/components/terminal" variant="outline" size="xs">
                Terminal API &rarr;
              </Button>
              <Button as="a" href="/components/typewriter" variant="outline" size="xs">
                Typewriter API &rarr;
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Terminal
              className="min-w-0"
              terminalTitle="dil-ui@astro-showcase:~$"
              lines={terminalLines}
              followOutput
              command={terminalInput}
              onCommandChange={(value) => setTerminalInput(value)}
              onCommandSubmit={handleTerminalSubmit}
              placeholder='Try "presets", "theme", or "version"'
              maxHeight={260}
            />

            <Card padding="lg" className="flex min-w-0 flex-col justify-between gap-4">
              <div className="space-y-3">
                <Badge variant="outline">Intrinsic ch width</Badge>
                <div className="showcase-mono text-xl font-bold text-[var(--dil-color-primary-text)]">
                  <Typewriter text="dil-ui@1.2.0 ready" />
                </div>
                <p className="text-sm text-[var(--dil-color-muted-text)]">
                  Typewriter computes its own intrinsic character width natively —
                  zero consumer inline-width workarounds required.
                </p>
              </div>
              <Alert variant="success">
                All interactive demos on this page use zero portfolio-specific code.
              </Alert>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-[var(--dil-color-muted-text)] sm:px-6">
          <p>
            {t.footerBuiltWith} <strong>Astro 5</strong> +{" "}
            <strong>React 19</strong> {t.footerConsuming}{" "}
            <code className="showcase-mono">dil-ui@1.2.0</code> {t.footerFromNpm}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/components"
              className="font-semibold text-[var(--dil-color-primary-text)] underline-offset-4 hover:underline"
            >
              Component API Docs
            </a>
            <a
              href="/llms.txt"
              className="font-semibold text-[var(--dil-color-primary-text)] underline-offset-4 hover:underline"
            >
              llms.txt (AI docs)
            </a>
            <a
              href="/isolation"
              className="font-semibold text-[var(--dil-color-primary-text)] underline-offset-4 hover:underline"
            >
              CSS Isolation Proof
            </a>
            <a
              href="https://www.npmjs.com/package/dil-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--dil-color-primary-text)] underline-offset-4 hover:underline"
            >
              npm package
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function ShowcaseApp() {
  const { preset, mode, setPreset, setMode } = usePersistedTheme();

  return (
    <ThemeProvider theme={preset} mode={mode}>
      <ShowcaseInner
        preset={preset}
        mode={mode}
        onPresetChange={setPreset}
        onModeChange={setMode}
      />
    </ThemeProvider>
  );
}
