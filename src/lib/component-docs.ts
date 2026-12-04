import { EXTRA_COMPONENT_DOCS } from "./component-docs-extra.ts";
import {
  MODE_OPTIONS,
  isPresetId,
  type ModeOption,
  type PresetId,
} from "./showcase-data.ts";

export const COMPONENT_CATEGORIES = [
  "Actions",
  "Data Display",
  "Data Entry",
  "Feedback",
  "Forms",
  "Navigation & Overlays",
  "Effects",
] as const;

export type ComponentCategory = (typeof COMPONENT_CATEGORIES)[number];
export type CategoryFilter = "All" | ComponentCategory;

export type ControlValue = string | boolean | number;
export type ControlValues = Record<string, ControlValue>;

export interface SelectControlSpec {
  type: "select";
  name: string;
  label: string;
  options: readonly string[];
}

export interface BooleanControlSpec {
  type: "boolean";
  name: string;
  label: string;
}

export interface TextControlSpec {
  type: "text";
  name: string;
  label: string;
  placeholder?: string;
}

export interface RangeControlSpec {
  type: "range";
  name: string;
  label: string;
  min: number;
  max: number;
  step?: number;
}

export type ControlSpec =
  | SelectControlSpec
  | BooleanControlSpec
  | TextControlSpec
  | RangeControlSpec;

export interface PropDoc {
  name: string;
  type: string;
  defaultValue?: string;
  required?: boolean;
  description: string;
}

export interface ComponentDocSpec {
  slug: string;
  name: string;
  category: ComponentCategory;
  summary: string;
  imports: readonly string[];
  defaultValues: ControlValues;
  controls: readonly ControlSpec[];
  props: readonly PropDoc[];
  notes: readonly string[];
  buildSnippet: (values: ControlValues) => string;
}

export interface JsxPropEntry {
  name: string;
  value: ControlValue | undefined;
  defaultValue?: ControlValue;
}

export function formatJsxProps(entries: readonly JsxPropEntry[]): string {
  const parts: string[] = [];

  for (const { name, value, defaultValue } of entries) {
    if (value === undefined || value === defaultValue) {
      continue;
    }

    if (typeof value === "boolean") {
      parts.push(value ? name : `${name}={false}`);
    } else if (typeof value === "number") {
      parts.push(`${name}={${value}}`);
    } else {
      const escaped = value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      parts.push(`${name}="${escaped}"`);
    }
  }

  return parts.join(" ");
}

function importLine(imports: readonly string[]): string {
  return `import { ${imports.join(", ")} } from "dil-ui";`;
}

function tagWithProps(tag: string, propsStr: string): string {
  return propsStr ? `<${tag} ${propsStr}>` : `<${tag}>`;
}

function selfClosingTag(tag: string, propsStr: string): string {
  return propsStr ? `<${tag} ${propsStr} />` : `<${tag} />`;
}

const CORE_COMPONENT_DOCS: readonly ComponentDocSpec[] = [
  {
    slug: "button",
    name: "Button",
    category: "Actions",
    summary:
      "Polymorphic action button supporting 10 theme-aware variants, 6 sizes, and WCAG AA foreground contrast.",
    imports: ["Button"],
    defaultValues: {
      variant: "primary",
      size: "md",
      label: "Deploy Release",
      disabled: false,
    },
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        options: [
          "primary",
          "secondary",
          "outline",
          "ghost",
          "success",
          "warning",
          "danger",
          "info",
          "muted",
          "terminal",
        ],
      },
      {
        type: "select",
        name: "size",
        label: "Size",
        options: ["xs", "sm", "md", "lg", "xl", "2xl"],
      },
      { type: "text", name: "label", label: "Label", placeholder: "Button label" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "success" | "warning" | "danger" | "info" | "muted" | "outline" | "ghost" | "terminal"',
        defaultValue: '"primary"',
        description: "Visual tone mapped to --dil-color-* fill and foreground tokens.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
        defaultValue: '"md"',
        description: "Controls padding and typography scale.",
      },
      {
        name: "as",
        type: 'ElementType (default "button")',
        defaultValue: '"button"',
        description: 'Render as another element or router Link (e.g. as="a" href="/docs").',
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Prevents interaction and applies muted disabled styling.",
      },
    ],
    notes: [
      'Use variant="danger" (not "destructive" or "error") for destructive actions.',
      'Pass asChild on DialogTrigger, PopoverTrigger, or TooltipTrigger when wrapping Button.',
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "variant", value: values.variant, defaultValue: "primary" },
        { name: "size", value: values.size, defaultValue: "md" },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      const label = String(values.label || "Click me");
      return `${importLine(["Button"])}\n\nexport function Example() {\n  return ${tagWithProps("Button", propsStr)}${label}</Button>;\n}`;
    },
  },
  {
    slug: "icon-button",
    name: "IconButton",
    category: "Actions",
    summary:
      "Compact square icon action button with consistent focus outlines and accessible naming.",
    imports: ["IconButton"],
    defaultValues: {
      variant: "primary",
      size: "md",
      ariaLabel: "Add item",
      disabled: false,
    },
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        options: ["primary", "secondary", "outline", "ghost"],
      },
      {
        type: "select",
        name: "size",
        label: "Size",
        options: ["xs", "sm", "md", "lg", "xl", "2xl"],
      },
      { type: "text", name: "ariaLabel", label: "aria-label" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "outline" | "ghost"',
        defaultValue: '"primary"',
        description: "Surface and border treatment for the icon trigger.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
        defaultValue: '"md"',
        description: "Square touch target dimensions.",
      },
      {
        name: "icon",
        type: "ReactNode",
        description: "Optional icon element (alternative to passing children).",
      },
      {
        name: "aria-label",
        type: "string",
        required: true,
        description: "Accessible name required for icon-only controls.",
      },
    ],
    notes: [
      "Always supply aria-label or aria-labelledby when rendering an icon without visible text.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "variant", value: values.variant, defaultValue: "primary" },
        { name: "size", value: values.size, defaultValue: "md" },
        { name: "aria-label", value: String(values.ariaLabel || "Action") },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["IconButton"])}\n\nexport function Example() {\n  return ${tagWithProps("IconButton", propsStr)}+</IconButton>;\n}`;
    },
  },
  {
    slug: "card",
    name: "Card",
    category: "Data Display",
    summary:
      "Theme-aware surface container that automatically applies border, shadow, radius, and backdrop blur tokens.",
    imports: ["Card"],
    defaultValues: {
      padding: "md",
    },
    controls: [
      {
        type: "select",
        name: "padding",
        label: "Padding",
        options: ["none", "sm", "md", "lg"],
      },
    ],
    props: [
      {
        name: "padding",
        type: '"none" | "sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Internal spacing preset for card content.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional host utility classes merged cleanly via tailwind-merge.",
      },
    ],
    notes: [
      "Card reads --dil-effect-backdrop-blur automatically, enabling frosted glass layers in glassmorphism mode.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "padding", value: values.padding, defaultValue: "md" },
      ]);
      return `${importLine(["Card"])}\n\nexport function Example() {\n  return (\n    ${tagWithProps("Card", propsStr)}\n      <h3>Release Summary</h3>\n      <p>Tokens, radius, and backdrop blur adapt to the active theme.</p>\n    </Card>\n  );\n}`;
    },
  },
  {
    slug: "badge",
    name: "Badge",
    category: "Data Display",
    summary:
      "Compact label and semantic status pill with automated >= 4.5:1 WCAG AA contrast across every preset.",
    imports: ["Badge"],
    defaultValues: {
      variant: "success",
      label: "Healthy",
    },
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        options: ["primary", "secondary", "outline", "success", "warning", "danger"],
      },
      { type: "text", name: "label", label: "Text" },
    ],
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "outline" | "success" | "warning" | "danger"',
        defaultValue: '"primary"',
        description: "Semantic tone or neutral outline style.",
      },
      {
        name: "className",
        type: "string",
        description: "Optional Tailwind or custom classes for layout tweaks.",
      },
    ],
    notes: [
      'Semantic status variants ("success", "warning", "danger") pair fill and foreground tokens verified at >= 4.5:1 contrast.',
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "variant", value: values.variant, defaultValue: "primary" },
      ]);
      const label = String(values.label || "Status");
      return `${importLine(["Badge"])}\n\nexport function Example() {\n  return ${tagWithProps("Badge", propsStr)}${label}</Badge>;\n}`;
    },
  },
  {
    slug: "media-carousel",
    name: "MediaCarousel",
    category: "Data Display",
    summary:
      "Keyboard- and touch-accessible media gallery with Arrow/Home/End navigation, captions, counters, and custom renderSlide.",
    imports: ["MediaCarousel", "type MediaCarouselItem"],
    defaultValues: {
      loop: true,
      showIndicators: true,
      showCounter: true,
    },
    controls: [
      { type: "boolean", name: "loop", label: "Loop slides" },
      { type: "boolean", name: "showIndicators", label: "Show indicators" },
      { type: "boolean", name: "showCounter", label: "Show counter" },
    ],
    props: [
      {
        name: "items",
        type: "ReadonlyArray<MediaCarouselItem>",
        required: true,
        description: "Slides containing src, alt, and optional id and caption.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: '"Media gallery"',
        description: "Accessible name for the carousel landmark region.",
      },
      {
        name: "loop",
        type: "boolean",
        defaultValue: "true",
        description: "Wraps navigation from the last slide back to the first.",
      },
      {
        name: "showIndicators",
        type: "boolean",
        defaultValue: "true",
        description: "Renders interactive dot indicators when multiple slides exist.",
      },
      {
        name: "showCounter",
        type: "boolean",
        defaultValue: "false",
        description: 'Displays a "1 / N" counter badge when multiple slides exist.',
      },
      {
        name: "renderSlide",
        type: "(item: MediaCarouselItem, index: number) => ReactNode",
        description: "Custom slide renderer for framework image components or video.",
      },
    ],
    notes: [
      "Supports ArrowLeft, ArrowRight, Home, and End keys plus horizontal touch swipe.",
      "Use renderSlide to integrate Next.js <Image> or Astro responsive images without coupling dil-ui to any framework.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "label", value: "Product screenshots" },
        { name: "loop", value: values.loop, defaultValue: true },
        { name: "showIndicators", value: values.showIndicators, defaultValue: true },
        { name: "showCounter", value: values.showCounter, defaultValue: false },
      ]);
      return `${importLine(["MediaCarousel", "type MediaCarouselItem"])}\n\nconst items: MediaCarouselItem[] = [\n  { id: "1", src: "/slides/slide-1.svg", alt: "Theme presets", caption: "Four built-in presets" },\n  { id: "2", src: "/slides/slide-2.svg", alt: "CSS isolation", caption: "Scoped styles" },\n];\n\nexport function Example() {\n  return <MediaCarousel items={items} ${propsStr} />;\n}`;
    },
  },
  {
    slug: "table",
    name: "Table",
    category: "Data Display",
    summary:
      "Semantic HTML table primitives and controlled DataTable with sorting, striped rows, loading skeletons, and pagination.",
    imports: ["DataTable"],
    defaultValues: {
      striped: true,
      sortable: true,
      isLoading: false,
    },
    controls: [
      { type: "boolean", name: "striped", label: "Striped rows" },
      { type: "boolean", name: "sortable", label: "Sortable columns" },
      { type: "boolean", name: "isLoading", label: "Loading state" },
    ],
    props: [
      {
        name: "header",
        type: "readonly (string | DataTableColumn)[]",
        required: true,
        description: "Column keys or objects specifying label and sortable flags.",
      },
      {
        name: "data",
        type: "readonly TableDataRow[]",
        required: true,
        description: "Current page of row objects keyed by column key.",
      },
      {
        name: "sortable",
        type: "boolean | readonly string[]",
        defaultValue: "false",
        description: "Enables sort controls globally or for specific column keys.",
      },
      {
        name: "striped",
        type: "boolean",
        defaultValue: "false",
        description: "Applies alternating row striping.",
      },
      {
        name: "isLoading",
        type: "boolean",
        defaultValue: "false",
        description: "Renders skeleton placeholder rows while fetching.",
      },
      {
        name: "onSortChange",
        type: "(sort: DataTableSort) => void",
        description: "Callback invoked when a sortable column header is clicked.",
      },
    ],
    notes: [
      "Compose Table, TableHeader, TableBody, TableRow, TableHead, and TableCell directly when you need full markup control.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "striped", value: values.striped, defaultValue: false },
        { name: "sortable", value: values.sortable, defaultValue: false },
        { name: "isLoading", value: values.isLoading, defaultValue: false },
      ]);
      return `${importLine(["DataTable"])}\n\nconst rows = [\n  { preset: "editorial", contrast: "AA >= 4.5:1", status: "Stable" },\n  { preset: "neobrutalism", contrast: "AA >= 4.5:1", status: "Stable" },\n];\n\nexport function Example() {\n  return (\n    <DataTable\n      header={["preset", "contrast", "status"]}\n      data={rows}${propsStr ? `\n      ${propsStr}` : ""}\n    />\n  );\n}`;
    },
  },
  {
    slug: "timeline",
    name: "Timeline",
    category: "Data Display",
    summary:
      "Vertical or horizontal activity and stepper timeline with semantic completed, active, and queued item states.",
    imports: ["Timeline", "TimelineItem"],
    defaultValues: {
      variant: "activity",
      connector: true,
      card: false,
    },
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        options: ["activity", "stepper"],
      },
      { type: "boolean", name: "connector", label: "Show connector" },
      { type: "boolean", name: "card", label: "Wrap items in card" },
    ],
    props: [
      {
        name: "orientation",
        type: '"vertical" | "horizontal"',
        defaultValue: '"vertical"',
        description: "Axis along which timeline items flow.",
      },
      {
        name: "variant",
        type: '"activity" | "stepper"',
        defaultValue: '"activity"',
        description: "Visual style for markers and spacing.",
      },
      {
        name: "connector",
        type: "boolean",
        defaultValue: "true",
        description: "Draws connecting track lines between adjacent items.",
      },
      {
        name: "TimelineItem.status",
        type: '"completed" | "active" | "queued" | "default"',
        defaultValue: '"default"',
        description: "Semantic progress state for an individual milestone.",
      },
      {
        name: "TimelineItem.card",
        type: "boolean",
        defaultValue: "false",
        description: "Renders the item body inside a bordered surface card.",
      },
    ],
    notes: [
      "Timeline renders a semantic <ol> and TimelineItem renders <li> for clear screen-reader sequence announcements.",
    ],
    buildSnippet: (values) => {
      const tlProps = formatJsxProps([
        { name: "variant", value: values.variant, defaultValue: "activity" },
        { name: "connector", value: values.connector, defaultValue: true },
      ]);
      const cardAttr = values.card ? " card" : "";
      return `${importLine(["Timeline", "TimelineItem"])}\n\nexport function Example() {\n  return (\n    ${tagWithProps("Timeline", tlProps)}\n      <TimelineItem status="completed" title="Design tokens" timestamp="Step 1"${cardAttr} />\n      <TimelineItem status="active" title="Component docs" timestamp="Step 2"${cardAttr} />\n      <TimelineItem status="queued" title="Publish release" timestamp="Step 3"${cardAttr} />\n    </Timeline>\n  );\n}`;
    },
  },
  {
    slug: "alert",
    name: "Alert",
    category: "Feedback",
    summary:
      "Persistent inline status and alert banner with automatic status/alert ARIA roles and surface-safe text accents.",
    imports: ["Alert"],
    defaultValues: {
      variant: "info",
      title: "Heads up",
      message: "Import dil-ui/styles.css once at your application root.",
    },
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        options: ["info", "success", "warning", "danger"],
      },
      { type: "text", name: "title", label: "Title" },
      { type: "text", name: "message", label: "Body copy" },
    ],
    props: [
      {
        name: "variant",
        type: '"info" | "success" | "warning" | "danger"',
        defaultValue: '"info"',
        description: "Controls semantic accent border, text token, and default ARIA role.",
      },
      {
        name: "title",
        type: "ReactNode",
        description: "Optional bold heading displayed at the top of the banner.",
      },
      {
        name: "icon",
        type: "ReactNode",
        description: "Optional leading icon element.",
      },
    ],
    notes: [
      'Automatically applies role="status" for info/success and role="alert" for warning/danger.',
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "variant", value: values.variant, defaultValue: "info" },
        { name: "title", value: String(values.title || "") || undefined },
      ]);
      const message = String(values.message || "Status update");
      return `${importLine(["Alert"])}\n\nexport function Example() {\n  return (\n    ${tagWithProps("Alert", propsStr)}\n      ${message}\n    </Alert>\n  );\n}`;
    },
  },
  {
    slug: "progress",
    name: "Progress",
    category: "Feedback",
    summary:
      "Accessible determinate progress bar with configurable sizing, ARIA value semantics, and optional percentage readout.",
    imports: ["Progress"],
    defaultValues: {
      value: 72,
      size: "md",
      showValue: true,
      label: "Build progress",
    },
    controls: [
      { type: "range", name: "value", label: "Value", min: 0, max: 100, step: 1 },
      { type: "select", name: "size", label: "Size", options: ["sm", "md", "lg"] },
      { type: "boolean", name: "showValue", label: "Show percentage" },
      { type: "text", name: "label", label: "Label" },
    ],
    props: [
      {
        name: "value",
        type: "number",
        defaultValue: "0",
        description: "Current progress value between 0 and max.",
      },
      {
        name: "max",
        type: "number",
        defaultValue: "100",
        description: "Upper bound for progress calculation.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Track height preset.",
      },
      {
        name: "label",
        type: "string",
        description: "Visible and accessible label describing the ongoing task.",
      },
      {
        name: "showValue",
        type: "boolean",
        defaultValue: "false",
        description: "Displays formatted percentage text beside the label.",
      },
    ],
    notes: [
      "Exposes role=\"progressbar\" with aria-valuenow, aria-valuemin, and aria-valuemax.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "value", value: Number(values.value) },
        { name: "size", value: values.size, defaultValue: "md" },
        { name: "label", value: String(values.label || "") || undefined },
        { name: "showValue", value: values.showValue, defaultValue: false },
      ]);
      return `${importLine(["Progress"])}\n\nexport function Example() {\n  return ${selfClosingTag("Progress", propsStr)};\n}`;
    },
  },
  {
    slug: "spinner",
    name: "Spinner",
    category: "Feedback",
    summary:
      "Reduced-motion-aware busy indicator inheriting active theme primary accents and accessible status labeling.",
    imports: ["Spinner"],
    defaultValues: {
      size: "md",
      label: "Loading data...",
    },
    controls: [
      {
        type: "select",
        name: "size",
        label: "Size",
        options: ["xs", "sm", "md", "lg", "xl"],
      },
      { type: "text", name: "label", label: "Accessible label" },
    ],
    props: [
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "xl"',
        defaultValue: '"md"',
        description: "Controls spinner diameter and stroke weight.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: '"Loading..."',
        description: "Screen-reader announcement attached to the busy indicator.",
      },
    ],
    notes: [
      "Respects prefers-reduced-motion automatically so users with motion sensitivity still receive clear busy feedback.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "size", value: values.size, defaultValue: "md" },
        { name: "label", value: String(values.label || "Loading..."), defaultValue: "Loading..." },
      ]);
      return `${importLine(["Spinner"])}\n\nexport function Example() {\n  return ${selfClosingTag("Spinner", propsStr)};\n}`;
    },
  },
  {
    slug: "input",
    name: "Input",
    category: "Forms",
    summary:
      "Single-line text field with built-in invalid state styling, inline error messages, and Label pairing.",
    imports: ["Input", "Label"],
    defaultValues: {
      placeholder: "you@example.com",
      invalid: false,
      errorMessage: "Enter a valid work email address.",
      disabled: false,
    },
    controls: [
      { type: "text", name: "placeholder", label: "Placeholder" },
      { type: "boolean", name: "invalid", label: "Invalid state" },
      { type: "text", name: "errorMessage", label: "Error message" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      {
        name: "invalid",
        type: "boolean",
        defaultValue: "false",
        description: "Marks the field invalid via aria-invalid and danger border tokens.",
      },
      {
        name: "errorMessage",
        type: "ReactNode",
        description: "Inline validation text linked to the input when invalid.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Prevents editing and dims the input surface.",
      },
    ],
    notes: [
      "Always pair Input with a matching <Label htmlFor=...> rather than relying on placeholder text alone.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "id", value: "email" },
        { name: "type", value: "email" },
        { name: "placeholder", value: String(values.placeholder || "") || undefined },
        { name: "invalid", value: values.invalid, defaultValue: false },
        {
          name: "errorMessage",
          value: values.invalid ? String(values.errorMessage || "") || undefined : undefined,
        },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["Input", "Label"])}\n\nexport function Example() {\n  return (\n    <div>\n      <Label htmlFor="email">Work Email</Label>\n      ${selfClosingTag("Input", propsStr)}\n    </div>\n  );\n}`;
    },
  },
  {
    slug: "select",
    name: "Select",
    category: "Forms",
    summary:
      "Native accessible dropdown control accepting either a string options array or custom <option> children.",
    imports: ["Label", "Select"],
    defaultValues: {
      disabled: false,
    },
    controls: [{ type: "boolean", name: "disabled", label: "Disabled" }],
    props: [
      {
        name: "options",
        type: "readonly string[]",
        description: "Shorthand list of string options (alternative to explicit <option> children).",
      },
      {
        name: "value",
        type: "string",
        description: "Controlled selected option value.",
      },
      {
        name: "onChange",
        type: "ChangeEventHandler<HTMLSelectElement>",
        description: "Fires when the user picks a new option.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disables selection.",
      },
    ],
    notes: [
      "Uses native <select> semantics for reliable mobile pickers and keyboard type-ahead.",
    ],
    buildSnippet: (values) => {
      const disabledAttr = values.disabled ? " disabled" : "";
      return `${importLine(["Label", "Select"])}\n\nexport function Example() {\n  return (\n    <div>\n      <Label htmlFor="preset">Theme Preset</Label>\n      <Select\n        id="preset"\n        options={["editorial", "neobrutalism", "glassmorphism", "retroterminal"]}${disabledAttr}\n      />\n    </div>\n  );\n}`;
    },
  },
  {
    slug: "slider",
    name: "Slider",
    category: "Forms",
    summary:
      "Keyboard-navigable single or multi-thumb range slider with controlled value and commit callbacks.",
    imports: ["Slider"],
    defaultValues: {
      value: 64,
      step: 4,
      disabled: false,
    },
    controls: [
      { type: "range", name: "value", label: "Value", min: 0, max: 100, step: 4 },
      { type: "select", name: "step", label: "Step", options: ["1", "4", "10"] },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      {
        name: "value",
        type: "number[]",
        description: "Controlled array of thumb values.",
      },
      {
        name: "defaultValue",
        type: "number[]",
        description: "Initial thumb values when uncontrolled.",
      },
      {
        name: "min / max / step",
        type: "number",
        defaultValue: "0 / 100 / 1",
        description: "Numeric bounds and increment step.",
      },
      {
        name: "onValueChange",
        type: "(value: number[]) => void",
        description: "Called continuously while dragging or nudging via arrow keys.",
      },
      {
        name: "onValueCommit",
        type: "(value: number[]) => void",
        description: "Called once pointer release or keyboard adjustment finishes.",
      },
    ],
    notes: [
      "Always provide aria-label or aria-labelledby so screen readers announce the slider's purpose.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "aria-label", value: "Threshold" },
        { name: "min", value: 0 },
        { name: "max", value: 100 },
        { name: "step", value: Number(values.step), defaultValue: 1 },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["Slider"])}\n\nexport function Example() {\n  return <Slider defaultValue={[${Number(values.value)}]} ${propsStr} />;\n}`;
    },
  },
  {
    slug: "file-input",
    name: "FileInput",
    category: "Forms",
    summary:
      "Drag-and-drop and click file picker that enforces maxFiles limits and renders optional image previews.",
    imports: ["FileInput"],
    defaultValues: {
      multiple: true,
      maxFiles: 2,
      showPreview: true,
      invalid: false,
    },
    controls: [
      { type: "boolean", name: "multiple", label: "Allow multiple files" },
      { type: "range", name: "maxFiles", label: "maxFiles", min: 1, max: 5, step: 1 },
      { type: "boolean", name: "showPreview", label: "Show image previews" },
      { type: "boolean", name: "invalid", label: "Invalid state" },
    ],
    props: [
      {
        name: "label",
        type: "ReactNode",
        description: "Prompt displayed inside the dropzone.",
      },
      {
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        description: "Permits selecting or dropping multiple files.",
      },
      {
        name: "maxFiles",
        type: "number",
        description: "Enforced maximum file count across both file dialog and drag-and-drop.",
      },
      {
        name: "showPreview",
        type: "boolean",
        defaultValue: "true",
        description: "Displays thumbnails for image uploads.",
      },
      {
        name: "onFilesChange",
        type: "(files: File[]) => void",
        description: "Called with the validated File array whenever selection changes.",
      },
    ],
    notes: [
      "maxFiles is enforced identically for native picker selection and drag-and-drop events.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "label", value: "Upload release assets" },
        { name: "multiple", value: values.multiple, defaultValue: false },
        { name: "maxFiles", value: Number(values.maxFiles) },
        { name: "showPreview", value: values.showPreview, defaultValue: true },
        { name: "invalid", value: values.invalid, defaultValue: false },
        {
          name: "errorMessage",
          value: values.invalid ? "Please attach at least one asset." : undefined,
        },
      ]);
      return `${importLine(["FileInput"])}\n\nexport function Example() {\n  return ${selfClosingTag("FileInput", propsStr)};\n}`;
    },
  },
  {
    slug: "accordion",
    name: "Accordion",
    category: "Navigation & Overlays",
    summary:
      "Accessible disclosure list supporting single or multiple open panels and keyboard navigation.",
    imports: ["Accordion", "AccordionItem", "AccordionTrigger", "AccordionContent"],
    defaultValues: {
      type: "single",
      collapsible: true,
    },
    controls: [
      { type: "select", name: "type", label: "Mode (type)", options: ["single", "multiple"] },
      { type: "boolean", name: "collapsible", label: "Collapsible (single mode)" },
    ],
    props: [
      {
        name: "type",
        type: '"single" | "multiple"',
        required: true,
        description: "Controls whether one or many items may remain expanded concurrently.",
      },
      {
        name: "collapsible",
        type: "boolean",
        defaultValue: "false",
        description: 'Allows closing the active panel when type="single".',
      },
      {
        name: "value / defaultValue",
        type: "string | string[]",
        description: "Controlled or initial expanded item value(s).",
      },
      {
        name: "onValueChange",
        type: "(value: string | string[]) => void",
        description: "Called whenever an item expands or collapses.",
      },
    ],
    notes: [
      "Each AccordionItem requires a unique string value prop.",
    ],
    buildSnippet: (values) => {
      const isSingle = values.type !== "multiple";
      const propsStr = isSingle
        ? formatJsxProps([
            { name: "type", value: "single" },
            { name: "collapsible", value: values.collapsible, defaultValue: false },
            { name: "defaultValue", value: "a" },
          ])
        : 'type="multiple" defaultValue={["a"]}';
      return `${importLine(["Accordion", "AccordionItem", "AccordionTrigger", "AccordionContent"])}\n\nexport function Example() {\n  return (\n    ${tagWithProps("Accordion", propsStr)}\n      <AccordionItem value="a">\n        <AccordionTrigger>Scoped styles</AccordionTrigger>\n        <AccordionContent>dil-ui scopes CSS under :where(.dil-ui-scope).</AccordionContent>\n      </AccordionItem>\n      <AccordionItem value="b">\n        <AccordionTrigger>SSR tokens</AccordionTrigger>\n        <AccordionContent>ThemeProvider outputs variables in initial HTML.</AccordionContent>\n      </AccordionItem>\n    </Accordion>\n  );\n}`;
    },
  },
  {
    slug: "dialog",
    name: "Dialog",
    category: "Navigation & Overlays",
    summary:
      "Modal dialog rendered via ThemedPortal so portals inherit active theme tokens and restore focus on Escape.",
    imports: [
      "Button",
      "Dialog",
      "DialogTrigger",
      "DialogContent",
      "DialogTitle",
      "DialogDescription",
      "DialogClose",
    ],
    defaultValues: {
      showClose: true,
      closeOnOverlayClick: true,
    },
    controls: [
      { type: "boolean", name: "showClose", label: "Show close icon" },
      { type: "boolean", name: "closeOnOverlayClick", label: "Close on backdrop click" },
    ],
    props: [
      {
        name: "open / defaultOpen",
        type: "boolean",
        description: "Controlled or uncontrolled open state.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Fires when the dialog opens or closes.",
      },
      {
        name: "closeOnOverlayClick",
        type: "boolean",
        defaultValue: "true",
        description: "Dismisses the dialog when clicking the backdrop overlay.",
      },
      {
        name: "DialogContent.showClose",
        type: "boolean",
        defaultValue: "true",
        description: "Displays the built-in top-right dismiss button.",
      },
      {
        name: "DialogTrigger.asChild",
        type: "boolean",
        defaultValue: "false",
        description: "Merges trigger props onto your child Button to avoid nested <button> tags.",
      },
    ],
    notes: [
      "Always pass asChild on DialogTrigger and DialogClose when wrapping a dil-ui Button.",
      "Pressing Escape closes the dialog and returns keyboard focus to the trigger.",
    ],
    buildSnippet: (values) => {
      const dialogProps = formatJsxProps([
        { name: "closeOnOverlayClick", value: values.closeOnOverlayClick, defaultValue: true },
      ]);
      const contentProps = formatJsxProps([
        { name: "showClose", value: values.showClose, defaultValue: true },
      ]);
      return `${importLine(["Button", "Dialog", "DialogTrigger", "DialogContent", "DialogTitle", "DialogDescription", "DialogClose"])}\n\nexport function Example() {\n  return (\n    ${tagWithProps("Dialog", dialogProps)}\n      <DialogTrigger asChild>\n        <Button variant="primary">Open Dialog</Button>\n      </DialogTrigger>\n      ${tagWithProps("DialogContent", contentProps)}\n        <DialogTitle>Confirm Action</DialogTitle>\n        <DialogDescription>Portals inherit active theme tokens automatically.</DialogDescription>\n        <DialogClose asChild>\n          <Button variant="outline" size="sm">Done</Button>\n        </DialogClose>\n      </DialogContent>\n    </Dialog>\n  );\n}`;
    },
  },
  {
    slug: "popover",
    name: "Popover",
    category: "Navigation & Overlays",
    summary:
      "Floating UI anchored panel rendered through ThemedPortal with configurable side, alignment, and offset.",
    imports: ["Button", "Popover", "PopoverTrigger", "PopoverContent"],
    defaultValues: {
      side: "bottom",
      align: "center",
    },
    controls: [
      { type: "select", name: "side", label: "Side", options: ["top", "right", "bottom", "left"] },
      { type: "select", name: "align", label: "Align", options: ["start", "center", "end"] },
    ],
    props: [
      {
        name: "open / defaultOpen",
        type: "boolean",
        description: "Controlled or initial open state.",
      },
      {
        name: "PopoverContent.side",
        type: '"top" | "right" | "bottom" | "left"',
        defaultValue: '"bottom"',
        description: "Preferred placement side relative to trigger.",
      },
      {
        name: "PopoverContent.align",
        type: '"start" | "center" | "end"',
        defaultValue: '"center"',
        description: "Cross-axis alignment along the trigger edge.",
      },
      {
        name: "PopoverContent.sideOffset",
        type: "number",
        defaultValue: "8",
        description: "Pixel gap between trigger and floating panel.",
      },
    ],
    notes: [
      "Pass asChild on PopoverTrigger when wrapping a Button.",
    ],
    buildSnippet: (values) => {
      const contentProps = formatJsxProps([
        { name: "side", value: values.side, defaultValue: "bottom" },
        { name: "align", value: values.align, defaultValue: "center" },
      ]);
      return `${importLine(["Button", "Popover", "PopoverTrigger", "PopoverContent"])}\n\nexport function Example() {\n  return (\n    <Popover>\n      <PopoverTrigger asChild>\n        <Button variant="outline">Open Popover</Button>\n      </PopoverTrigger>\n      ${tagWithProps("PopoverContent", contentProps)}\n        Anchored content inheriting active theme tokens.\n      </PopoverContent>\n    </Popover>\n  );\n}`;
    },
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    category: "Navigation & Overlays",
    summary:
      "Hover- and focus-triggered contextual hint rendered in a themed portal.",
    imports: ["Button", "Tooltip", "TooltipTrigger", "TooltipContent"],
    defaultValues: {
      side: "top",
      text: "Press Ctrl+K to search",
    },
    controls: [
      { type: "select", name: "side", label: "Side", options: ["top", "right", "bottom", "left"] },
      { type: "text", name: "text", label: "Tooltip text" },
    ],
    props: [
      {
        name: "delayDuration",
        type: "number",
        description: "Delay in milliseconds before showing on pointer hover.",
      },
      {
        name: "TooltipContent.side",
        type: '"top" | "right" | "bottom" | "left"',
        defaultValue: '"top"',
        description: "Preferred side relative to the trigger.",
      },
      {
        name: "TooltipTrigger.asChild",
        type: "boolean",
        defaultValue: "false",
        description: "Attaches tooltip handlers directly to the child focusable control.",
      },
    ],
    notes: [
      "Keep tooltips concise and non-interactive; use Popover when users need buttons or links inside the overlay.",
    ],
    buildSnippet: (values) => {
      const contentProps = formatJsxProps([
        { name: "side", value: values.side, defaultValue: "top" },
      ]);
      const text = String(values.text || "Helpful hint");
      return `${importLine(["Button", "Tooltip", "TooltipTrigger", "TooltipContent"])}\n\nexport function Example() {\n  return (\n    <Tooltip>\n      <TooltipTrigger asChild>\n        <Button variant="ghost">Hover or focus</Button>\n      </TooltipTrigger>\n      ${tagWithProps("TooltipContent", contentProps)}${text}</TooltipContent>\n    </Tooltip>\n  );\n}`;
    },
  },
  {
    slug: "terminal",
    name: "Terminal",
    category: "Effects",
    summary:
      "Interactive command-line output and prompt surface supporting system/command/output lines and controlled input.",
    imports: ["Terminal", "type TerminalLine"],
    defaultValues: {
      terminalTitle: "dil-ui@docs:~$",
      showInput: true,
      followOutput: true,
    },
    controls: [
      { type: "text", name: "terminalTitle", label: "Window title" },
      { type: "boolean", name: "showInput", label: "Show command prompt" },
      { type: "boolean", name: "followOutput", label: "Auto-scroll output" },
    ],
    props: [
      {
        name: "lines",
        type: "readonly TerminalLine[]",
        required: true,
        description: 'Log entries with text and optional type ("command" | "system" | "output").',
      },
      {
        name: "terminalTitle",
        type: "ReactNode",
        description: "Title text displayed in the terminal header bar.",
      },
      {
        name: "showInput",
        type: "boolean",
        defaultValue: "true",
        description: "Toggles the interactive command prompt input.",
      },
      {
        name: "followOutput",
        type: "boolean",
        defaultValue: "false",
        description: "Scrolls to the latest line automatically when lines update.",
      },
      {
        name: "onCommandSubmit",
        type: "(command: string, event: FormEvent) => void",
        description: "Handles submitted commands.",
      },
    ],
    notes: [
      "Use controlled command and onCommandChange props when implementing ArrowUp/ArrowDown command history.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "terminalTitle", value: String(values.terminalTitle || "terminal:~$") },
        { name: "showInput", value: values.showInput, defaultValue: true },
        { name: "followOutput", value: values.followOutput, defaultValue: false },
      ]);
      return `${importLine(["Terminal", "type TerminalLine"])}\n\nconst lines: TerminalLine[] = [\n  { id: 1, type: "system", text: "dil-ui@1.0.0 ready" },\n  { id: 2, type: "output", text: "Type help to list commands." },\n];\n\nexport function Example() {\n  return <Terminal lines={lines} ${propsStr} />;\n}`;
    },
  },
  {
    slug: "typewriter",
    name: "Typewriter",
    category: "Effects",
    summary:
      "Step-animated typing text that computes its intrinsic ch width natively without consumer width workarounds.",
    imports: ["Typewriter"],
    defaultValues: {
      text: "dil-ui@1.0.0 ready",
      duration: 2400,
    },
    controls: [
      { type: "text", name: "text", label: "Text" },
      { type: "range", name: "duration", label: "Duration (ms)", min: 600, max: 5000, step: 200 },
    ],
    props: [
      {
        name: "text",
        type: "string",
        required: true,
        description: "String to reveal character-by-character; width is computed in ch units.",
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "2000",
        description: "Total animation duration in milliseconds.",
      },
    ],
    notes: [
      "Automatically caps width at max-width: 100% and respects prefers-reduced-motion.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "text", value: String(values.text || "dil-ui@1.0.0 ready") },
        { name: "duration", value: Number(values.duration), defaultValue: 2000 },
      ]);
      return `${importLine(["Typewriter"])}\n\nexport function Example() {\n  return ${selfClosingTag("Typewriter", propsStr)};\n}`;
    },
  },
];

export const COMPONENT_DOCS: readonly ComponentDocSpec[] = [
  ...CORE_COMPONENT_DOCS,
  ...EXTRA_COMPONENT_DOCS,
];

export function getComponentDoc(slug: string): ComponentDocSpec | undefined {
  return COMPONENT_DOCS.find((doc) => doc.slug === slug);
}

export function filterComponentDocs(
  query: string,
  category: CategoryFilter = "All",
): ComponentDocSpec[] {
  const normalized = query.trim().toLowerCase();

  return COMPONENT_DOCS.filter((doc) => {
    if (category !== "All" && doc.category !== category) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    const haystack = [
      doc.name,
      doc.slug,
      doc.category,
      doc.summary,
      ...doc.imports,
      ...doc.props.map((prop) => prop.name),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function getAdjacentComponentDocs(slug: string): {
  previous?: ComponentDocSpec;
  next?: ComponentDocSpec;
} {
  const index = COMPONENT_DOCS.findIndex((doc) => doc.slug === slug);
  if (index === -1) {
    return {};
  }
  return {
    previous: index > 0 ? COMPONENT_DOCS[index - 1] : undefined,
    next: index < COMPONENT_DOCS.length - 1 ? COMPONENT_DOCS[index + 1] : undefined,
  };
}

export interface StoredThemePreference {
  preset: PresetId;
  mode: ModeOption;
}

export const THEME_STORAGE_KEY = "dil-ui-showcase:theme";

export const DEFAULT_THEME_PREFERENCE: StoredThemePreference = {
  preset: "editorial",
  mode: "system",
};

function isModeOption(value: unknown): value is ModeOption {
  return (
    typeof value === "string" &&
    (MODE_OPTIONS as readonly string[]).includes(value)
  );
}

export function parseStoredThemePreference(
  raw: string | null | undefined,
): StoredThemePreference {
  if (!raw) {
    return { ...DEFAULT_THEME_PREFERENCE };
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return { ...DEFAULT_THEME_PREFERENCE };
    }
    const record = parsed as Record<string, unknown>;
    return {
      preset: isPresetId(record.preset)
        ? record.preset
        : DEFAULT_THEME_PREFERENCE.preset,
      mode: isModeOption(record.mode)
        ? record.mode
        : DEFAULT_THEME_PREFERENCE.mode,
    };
  } catch {
    return { ...DEFAULT_THEME_PREFERENCE };
  }
}
