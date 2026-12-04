import { useState } from "react";
import {
  Avatar,
  Badge,
  Bar,
  BarChart,
  Button,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartXAxis,
  ChartYAxis,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Combobox,
  Counter,
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  GradientText,
  Label,
  List,
  ListItem,
  LoadingBar,
  Marquee,
  MonthPicker,
  MultiSelect,
  NeoNavbar,
  NeoSidebar,
  PatternBackground,
  Radio,
  RichText,
  RichTextEditor,
  Skeleton,
  SurfaceOverlay,
  Switch,
  TextArea,
  TextHover,
  TimePicker,
  TimeRangePicker,
  ToastProvider,
  useToast,
  type AvatarSize,
  type DateRangePickerProps,
  type ListMarker,
  type ListSpacing,
  type ListType,
  type LoadingBarVariant,
  type PatternVariant,
  type SkeletonVariant,
  type SurfaceOverlayTone,
  type SurfaceOverlayVariant,
  type TimeRangeValue,
  type ToastVariant,
} from "dil-ui";

import type { ControlValues } from "../lib/component-docs";

const CHART_SAMPLE_DATA = [
  { quarter: "Q1", releases: 4 },
  { quarter: "Q2", releases: 7 },
  { quarter: "Q3", releases: 9 },
  { quarter: "Q4", releases: 12 },
];

function ToastDemoTrigger({
  variant,
  title,
}: {
  variant: ToastVariant;
  title: string;
}) {
  const { toast } = useToast();
  return (
    <Button
      type="button"
      variant="primary"
      size="sm"
      onClick={() =>
        toast({
          variant,
          title,
          description: "Triggered via useToast() inside ToastProvider.",
        })
      }
    >
      Show {variant} toast
    </Button>
  );
}

export default function ComponentPreviewExtra({
  slug,
  values,
}: {
  slug: string;
  values: ControlValues;
}) {
  const [richTextSource, setRichTextSource] = useState(
    "Ship **safe** *formatted* text with `dil-ui@1.1.0` and [docs](https://dil-ui-showcase.vercel.app).\n\n- Zero HTML injection\n- Live preview toggle",
  );
  const [comboValue, setComboValue] = useState("Astro");
  const [dateValue, setDateValue] = useState("2026-12-04");
  const [dateRange, setDateRange] = useState<
    NonNullable<DateRangePickerProps["value"]>
  >({
    start: "2026-12-04",
    end: "2026-12-10",
  });
  const [dateTimeValue, setDateTimeValue] = useState("2026-12-04T09:30");
  const [monthValue, setMonthValue] = useState("2026-12");
  const [timeValue, setTimeValue] = useState("09:30");
  const [timeRange, setTimeRange] = useState<TimeRangeValue>({
    start: "09:00",
    end: "17:30",
  });
  const [checkedBox, setCheckedBox] = useState(true);
  const [switchOn, setSwitchOn] = useState(true);
  const [radioChannel, setRadioChannel] = useState("stable");

  switch (slug) {
    case "rich-text":
      return (
        <div className="w-full max-w-lg rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] p-4">
          <RichText
            content={String(values.content || "")}
            inline={Boolean(values.inline)}
            openLinksInNewTab={Boolean(values.openLinksInNewTab)}
          />
        </div>
      );

    case "rich-text-editor":
      return (
        <div className="w-full max-w-lg">
          <RichTextEditor
            aria-label="Interactive rich text editor preview"
            value={richTextSource}
            onChange={setRichTextSource}
            allowLists={Boolean(values.allowLists)}
            inlinePreview={Boolean(values.inlinePreview)}
            maxLength={Number(values.maxLength) || 500}
            disabled={Boolean(values.disabled)}
          />
        </div>
      );

    case "combobox":
      return (
        <div className="w-full max-w-sm space-y-1.5">
          <Label htmlFor="preview-combobox">Framework</Label>
          <Combobox
            id="preview-combobox"
            options={["Astro", "Next.js", "Vite", "Remix", "React Router"]}
            value={comboValue}
            onChange={(event) => setComboValue(event.target.value)}
            placeholder={String(values.placeholder || "Search framework...")}
            disabled={Boolean(values.disabled)}
          />
        </div>
      );

    case "multi-select":
      return (
        <div className="w-full max-w-sm">
          <MultiSelect
            options={["React 19", "TypeScript", "Astro 5", "Tailwind v4", "Vitest"]}
            defaultValue={["React 19", "TypeScript"]}
            searchable={Boolean(values.searchable)}
            placeholder={String(values.placeholder || "Select technologies...")}
          />
        </div>
      );

    case "date-picker":
      return (
        <div className="w-full max-w-sm space-y-1.5">
          <Label htmlFor="preview-date-picker">Release Date</Label>
          <DatePicker
            id="preview-date-picker"
            value={dateValue}
            onChange={(event) => setDateValue(event.target.value)}
            allowTextInput={Boolean(values.allowTextInput)}
            disabled={Boolean(values.disabled)}
          />
        </div>
      );

    case "date-range-picker":
      return (
        <div className="w-full max-w-sm">
          <DateRangePicker
            value={dateRange}
            onChange={setDateRange}
            placeholder={String(values.placeholder || "Select sprint window")}
          />
        </div>
      );

    case "date-time-picker":
      return (
        <div className="w-full max-w-sm space-y-1.5">
          <Label htmlFor="preview-datetime-picker">Scheduled Deploy</Label>
          <DateTimePicker
            id="preview-datetime-picker"
            value={dateTimeValue}
            onChange={(event) => setDateTimeValue(event.target.value)}
            allowTextInput={Boolean(values.allowTextInput)}
            disabled={Boolean(values.disabled)}
          />
        </div>
      );

    case "month-picker":
      return (
        <div className="w-full max-w-sm space-y-1.5">
          <Label htmlFor="preview-month-picker">Billing Month</Label>
          <MonthPicker
            id="preview-month-picker"
            value={monthValue}
            onChange={(event) => setMonthValue(event.target.value)}
            allowTextInput={Boolean(values.allowTextInput)}
            disabled={Boolean(values.disabled)}
          />
        </div>
      );

    case "time-picker":
      return (
        <div className="w-full max-w-sm space-y-1.5">
          <Label htmlFor="preview-time-picker">Standup Time</Label>
          <TimePicker
            id="preview-time-picker"
            value={timeValue}
            onChange={(event) => setTimeValue(event.target.value)}
            allowTextInput={Boolean(values.allowTextInput)}
            disabled={Boolean(values.disabled)}
          />
        </div>
      );

    case "time-range-picker":
      return (
        <div className="w-full max-w-sm">
          <TimeRangePicker
            value={timeRange}
            onChange={setTimeRange}
            placeholder={String(values.placeholder || "Select office hours")}
          />
        </div>
      );

    case "avatar":
      return (
        <Avatar
          size={String(values.size) as AvatarSize}
          fallback={String(values.fallback || "DU")}
        />
      );

    case "list":
      return (
        <div className="w-full max-w-md rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] p-4">
          <List
            type={String(values.type) as ListType}
            marker={String(values.marker) as ListMarker}
            spacing={String(values.spacing) as ListSpacing}
          >
            <ListItem>Scoped CSS isolation via :where(.dil-ui-scope)</ListItem>
            <ListItem>WCAG AA contrast tokens in light &amp; dark</ListItem>
            <ListItem>SSR-ready ThemeProvider &amp; ThemeScope</ListItem>
          </List>
        </div>
      );

    case "chart":
      return (
        <div className="w-full max-w-md">
          <ChartContainer
            config={{ releases: { label: "Releases" } }}
            accessibilityLayer={Boolean(values.accessibilityLayer)}
            className="h-56 w-full"
          >
            <BarChart data={CHART_SAMPLE_DATA}>
              <ChartXAxis dataKey="quarter" />
              <ChartYAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="releases" fill="var(--dil-color-primary)" />
            </BarChart>
          </ChartContainer>
        </div>
      );

    case "skeleton": {
      const variant = String(values.variant) as SkeletonVariant;
      const loading = Boolean(values.loading);
      return loading ? (
        <Skeleton
          variant={variant}
          loading
          className={variant === "circle" ? "h-12 w-12" : "h-6 w-56"}
        />
      ) : (
        <Skeleton variant={variant} loading={false}>
          <Badge variant="success">Loaded content</Badge>
        </Skeleton>
      );
    }

    case "toast":
      return (
        <ToastProvider>
          <ToastDemoTrigger
            variant={String(values.variant) as ToastVariant}
            title={String(values.title || "Release published")}
          />
        </ToastProvider>
      );

    case "checkbox":
      return (
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--dil-color-text)]">
          <Checkbox
            checked={Boolean(values.checked) && checkedBox}
            disabled={Boolean(values.disabled)}
            onChange={(event) => setCheckedBox(event.target.checked)}
          />
          <span>Enable strict contrast checks</span>
        </label>
      );

    case "radio":
      return (
        <fieldset className="flex flex-wrap gap-4 text-sm text-[var(--dil-color-text)]">
          <label className="inline-flex cursor-pointer items-center gap-2">
            <Radio
              name="preview-channel"
              value="stable"
              checked={radioChannel === "stable"}
              disabled={Boolean(values.disabled)}
              onChange={() => setRadioChannel("stable")}
            />
            <span>Stable</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2">
            <Radio
              name="preview-channel"
              value="next"
              checked={radioChannel === "next"}
              disabled={Boolean(values.disabled)}
              onChange={() => setRadioChannel("next")}
            />
            <span>Next</span>
          </label>
        </fieldset>
      );

    case "switch":
      return (
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--dil-color-text)]">
          <Switch
            checked={Boolean(values.checked) && switchOn}
            disabled={Boolean(values.disabled)}
            onChange={(event) => setSwitchOn(event.target.checked)}
          />
          <span>Auto-sync theme mode</span>
        </label>
      );

    case "textarea":
      return (
        <div className="w-full max-w-md space-y-1.5">
          <Label htmlFor="preview-textarea">Notes</Label>
          <TextArea
            id="preview-textarea"
            rows={Number(values.rows) || 4}
            placeholder={String(values.placeholder || "Write release notes...")}
            disabled={Boolean(values.disabled)}
          />
        </div>
      );

    case "collapsible":
      return (
        <div className="w-full max-w-md rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] p-4">
          <Collapsible
            key={String(values.defaultOpen)}
            defaultOpen={Boolean(values.defaultOpen)}
          >
            <CollapsibleTrigger className="w-full text-left font-semibold">
              Toggle technical notes
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-2 text-sm text-[var(--dil-color-muted-text)]">
              Collapsible reveals secondary details without cluttering primary flows.
            </CollapsibleContent>
          </Collapsible>
        </div>
      );

    case "loading-bar":
      return (
        <div className="w-full max-w-md">
          <LoadingBar
            variant={String(values.variant) as LoadingBarVariant}
            value={values.indeterminate ? undefined : Number(values.value)}
            indeterminate={Boolean(values.indeterminate)}
            label="Syncing workspace"
          />
        </div>
      );

    case "neo-navbar":
      return (
        <div className="w-full overflow-hidden rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)]">
          <NeoNavbar
            brand={<strong className="showcase-mono text-sm">app-ui</strong>}
            items={[
              { label: "Home", href: "#preview-home", active: true },
              { label: "Docs", href: "#preview-docs" },
            ]}
            menuLabel={String(values.menuLabel || "Toggle navigation menu")}
          />
        </div>
      );

    case "neo-sidebar":
      return (
        <div className="w-full max-w-xs overflow-hidden rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)]">
          <NeoSidebar
            brand={
              <strong className="showcase-heading text-sm">
                {String(values.brandLabel || "Workspace")}
              </strong>
            }
            items={[
              { label: "Overview", href: "#overview", active: true },
              { label: "Tokens", href: "#tokens" },
              { label: "Components", href: "#components" },
            ]}
          />
        </div>
      );

    case "pattern-background":
      return (
        <div className="relative flex h-40 w-full max-w-md items-center justify-center overflow-hidden rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)]">
          <PatternBackground
            variant={String(values.variant) as PatternVariant}
            spacing={Number(values.spacing) || 24}
            opacity={Number(values.opacity) || 0.35}
          />
          <Badge variant="primary" className="relative z-10">
            {String(values.variant)} pattern
          </Badge>
        </div>
      );

    case "surface-overlay":
      return (
        <div className="relative flex h-40 w-full max-w-md items-center justify-center overflow-hidden rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)]">
          <SurfaceOverlay
            variant={String(values.variant) as SurfaceOverlayVariant}
            tone={String(values.tone) as SurfaceOverlayTone}
            opacity={Number(values.opacity) || 0.4}
            animated={Boolean(values.animated)}
          />
          <Badge variant="primary" className="relative z-10">
            {String(values.variant)} overlay
          </Badge>
        </div>
      );

    case "counter":
      return (
        <div className="showcase-heading text-4xl font-bold text-[var(--dil-color-primary-text)]">
          <Counter
            key={`${Number(values.value)}-${String(values.prefix)}-${String(values.suffix)}`}
            value={Number(values.value) || 107}
            prefix={String(values.prefix || "")}
            suffix={String(values.suffix || "")}
          />
        </div>
      );

    case "gradient-text":
      return (
        <GradientText className="showcase-heading text-2xl font-bold sm:text-3xl">
          {String(values.text || "Multi-theme React 19 UI")}
        </GradientText>
      );

    case "marquee":
      return (
        <div className="w-full max-w-lg overflow-hidden rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] py-4">
          <Marquee
            duration={Number(values.duration) || 18}
            pauseOnHover={Boolean(values.pauseOnHover)}
          >
            <Badge variant="outline">React 19</Badge>
            <Badge variant="outline">TypeScript</Badge>
            <Badge variant="outline">Tailwind v4</Badge>
            <Badge variant="outline">WCAG AA</Badge>
            <Badge variant="outline">Astro 5</Badge>
          </Marquee>
        </div>
      );

    case "text-hover":
      return (
        <div className="showcase-heading text-xl font-bold text-[var(--dil-color-primary-text)]">
          <TextHover
            text={String(values.text || "Hover or focus me")}
            hoverText={String(values.hoverText || "dil-ui@1.1.0 ready")}
          />
        </div>
      );

    default:
      return null;
  }
}
