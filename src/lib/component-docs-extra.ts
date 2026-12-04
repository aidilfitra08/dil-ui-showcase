import {
  formatJsxProps,
  type ComponentDocSpec,
} from "./component-docs.ts";

function importLine(imports: readonly string[]): string {
  return `import { ${imports.join(", ")} } from "dil-ui";`;
}

function tagWithProps(tag: string, propsStr: string): string {
  return propsStr ? `<${tag} ${propsStr}>` : `<${tag}>`;
}

function selfClosingTag(tag: string, propsStr: string): string {
  return propsStr ? `<${tag} ${propsStr} />` : `<${tag} />`;
}

export const EXTRA_COMPONENT_DOCS: readonly ComponentDocSpec[] = [
  // --- New v1.1.0 Rich-Text Suite ---
  {
    slug: "rich-text",
    name: "RichText",
    category: "Data Display",
    summary:
      "Zero-HTML formatted-text AST renderer supporting bold, italic, inline code, allowlisted links, and lists with zero dangerouslySetInnerHTML.",
    imports: ["RichText"],
    defaultValues: {
      inline: false,
      openLinksInNewTab: true,
      content:
        "Build **accessible** *multi-theme* `React 19` apps with [dil-ui](https://www.npmjs.com/package/dil-ui).\n\n- Scoped CSS\n- Zero HTML injection",
    },
    controls: [
      { type: "boolean", name: "inline", label: "Inline mode (<span>)" },
      { type: "boolean", name: "openLinksInNewTab", label: "Open links in new tab" },
      { type: "text", name: "content", label: "Formatted source" },
    ],
    props: [
      {
        name: "content",
        type: "string",
        required: true,
        description: "Restricted-Markdown source (**bold**, *italic*, `code`, [label](url), lists).",
      },
      {
        name: "inline",
        type: "boolean",
        defaultValue: "false",
        description: "Renders inline inside a <span> without block paragraphs or lists.",
      },
      {
        name: "allowedProtocols",
        type: "readonly string[]",
        defaultValue: '["http:", "https:", "mailto:"]',
        description: "Allowlisted URL schemes; disallowed links degrade safely to plain text.",
      },
      {
        name: "openLinksInNewTab",
        type: "boolean",
        defaultValue: "true",
        description: 'Adds target="_blank" and rel="noopener noreferrer" to non-mailto links.',
      },
    ],
    notes: [
      "Zero hooks — safe in React Server Components, SSR, and client islands.",
      "Raw HTML tags and javascript: links render as harmless literal text.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "inline", value: values.inline, defaultValue: false },
        { name: "openLinksInNewTab", value: values.openLinksInNewTab, defaultValue: true },
      ]);
      const src = JSON.stringify(String(values.content || "Build **safe** `React` UI."));
      return `${importLine(["RichText"])}\n\nexport function Example() {\n  return <RichText content={${src}}${propsStr ? ` ${propsStr}` : ""} />;\n}`;
    },
  },
  {
    slug: "rich-text-editor",
    name: "RichTextEditor",
    category: "Forms",
    summary:
      "Accessible zero-HTML formatted-text editor with inline SVG toolbar, keyboard shortcuts (Ctrl/Cmd+B/I/E/K), Write/Preview toggle, and live unsafe-URL alerts.",
    imports: ["RichTextEditor"],
    defaultValues: {
      allowLists: true,
      inlinePreview: false,
      maxLength: 500,
      disabled: false,
    },
    controls: [
      { type: "boolean", name: "allowLists", label: "Allow list buttons" },
      { type: "boolean", name: "inlinePreview", label: "Inline preview" },
      { type: "range", name: "maxLength", label: "maxLength", min: 50, max: 1000, step: 50 },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "Controlled or initial formatted-text source.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        description: "Called on typing, toolbar formatting, or keyboard shortcuts.",
      },
      {
        name: "allowLists",
        type: "boolean",
        defaultValue: "true",
        description: "Shows bullet and numbered list toolbar controls.",
      },
      {
        name: "maxLength",
        type: "number",
        description: "Displays a live character counter and marks overflow via Alert + aria-invalid.",
      },
      {
        name: "allowedProtocols",
        type: "readonly string[]",
        defaultValue: '["http:", "https:", "mailto:"]',
        description: "Protocol allowlist enforced in live link alerts and preview.",
      },
    ],
    notes: [
      "Pair with validateRichText() on your server handler for matching end-to-end validation.",
      "Zero external icon dependencies — ships crisp inline SVG icons.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "aria-label", value: "Release summary" },
        { name: "allowLists", value: values.allowLists, defaultValue: true },
        { name: "inlinePreview", value: values.inlinePreview, defaultValue: false },
        { name: "maxLength", value: Number(values.maxLength) },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["RichTextEditor"])}\n\nexport function Example() {\n  return (\n    <RichTextEditor\n      defaultValue="Ship **safe** *formatted* text with [docs](https://example.com)."\n      ${propsStr}\n    />\n  );\n}`;
    },
  },

  // --- Data Entry Pickers (all 8 hardened in v1.1.0) ---
  {
    slug: "combobox",
    name: "Combobox",
    category: "Data Entry",
    summary:
      "Searchable single-select combobox with role=\"combobox\" ARIA, Arrow/Enter/Escape keyboard navigation, and themed popover listbox.",
    imports: ["Combobox", "Label"],
    defaultValues: {
      placeholder: "Search framework...",
      disabled: false,
    },
    controls: [
      { type: "text", name: "placeholder", label: "Placeholder" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      {
        name: "options",
        type: "readonly string[]",
        defaultValue: "[]",
        description: "Filterable option labels displayed in the popover listbox.",
      },
      {
        name: "value / defaultValue",
        type: "string",
        description: "Controlled or initial query/selected value.",
      },
      {
        name: "onChange",
        type: "ChangeEventHandler<HTMLInputElement>",
        description: "Fires on typing and when picking an option by click or Enter.",
      },
    ],
    notes: [
      "Supports ArrowDown, ArrowUp, Enter selection, and Escape dismissal.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "id", value: "framework" },
        { name: "placeholder", value: String(values.placeholder || "Search...") },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["Combobox", "Label"])}\n\nexport function Example() {\n  return (\n    <div>\n      <Label htmlFor="framework">Framework</Label>\n      <Combobox options={["Astro", "Next.js", "Vite", "Remix"]} ${propsStr} />\n    </div>\n  );\n}`;
    },
  },
  {
    slug: "multi-select",
    name: "MultiSelect",
    category: "Data Entry",
    summary:
      "Multi-choice tag selector with removable chips, optional inline search, Backspace chip removal, and themed popover options.",
    imports: ["MultiSelect"],
    defaultValues: {
      searchable: true,
      placeholder: "Select technologies...",
    },
    controls: [
      { type: "boolean", name: "searchable", label: "Searchable" },
      { type: "text", name: "placeholder", label: "Placeholder" },
    ],
    props: [
      {
        name: "options",
        type: "readonly string[]",
        required: true,
        description: "Selectable option labels.",
      },
      {
        name: "searchable",
        type: "boolean",
        defaultValue: "false",
        description: "Renders an inline filter input inside the chip container.",
      },
      {
        name: "value / defaultValue",
        type: "string[]",
        description: "Controlled or initial selected option values.",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: '"Select options"',
        description: "Prompt shown when no items are selected.",
      },
    ],
    notes: [
      "Pressing Backspace in an empty search box removes the last selected chip.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "searchable", value: values.searchable, defaultValue: false },
        { name: "placeholder", value: String(values.placeholder || "Select options"), defaultValue: "Select options" },
      ]);
      return `${importLine(["MultiSelect"])}\n\nexport function Example() {\n  return (\n    <MultiSelect\n      options={["React 19", "TypeScript", "Astro 5", "Tailwind v4"]}\n      defaultValue={["React 19"]}${propsStr ? `\n      ${propsStr}` : ""}\n    />\n  );\n}`;
    },
  },
  {
    slug: "date-picker",
    name: "DatePicker",
    category: "Data Entry",
    summary:
      "Timezone-safe local YYYY-MM-DD date picker with a 6-week 42-day calendar popover and month/year drill-down views.",
    imports: ["DatePicker", "Label"],
    defaultValues: {
      allowTextInput: true,
      disabled: false,
    },
    controls: [
      { type: "boolean", name: "allowTextInput", label: "Allow keyboard date typing" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "Local ISO date string (YYYY-MM-DD).",
      },
      {
        name: "allowTextInput",
        type: "boolean",
        defaultValue: "true",
        description: "Permits direct keyboard input alongside calendar popover selection.",
      },
      {
        name: "onChange",
        type: "ChangeEventHandler<HTMLInputElement>",
        description: "Called with local YYYY-MM-DD value on date selection.",
      },
    ],
    notes: [
      "Formats local dates without UTC toISOString() shifts and renders full 6-week months.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "id", value: "release-date" },
        { name: "defaultValue", value: "2026-12-04" },
        { name: "allowTextInput", value: values.allowTextInput, defaultValue: true },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["DatePicker", "Label"])}\n\nexport function Example() {\n  return (\n    <div>\n      <Label htmlFor="release-date">Release Date</Label>\n      ${selfClosingTag("DatePicker", propsStr)}\n    </div>\n  );\n}`;
    },
  },
  {
    slug: "date-range-picker",
    name: "DateRangePicker",
    category: "Data Entry",
    summary:
      "Start-to-end date range selector with highlighted in-range days, month/year jump views, and local YYYY-MM-DD output.",
    imports: ["DateRangePicker"],
    defaultValues: {
      placeholder: "Select sprint window",
    },
    controls: [{ type: "text", name: "placeholder", label: "Placeholder" }],
    props: [
      {
        name: "value / defaultValue",
        type: "{ start?: string; end?: string }",
        description: "Controlled or initial local YYYY-MM-DD date range.",
      },
      {
        name: "onChange",
        type: "(value: DateRangeValue) => void",
        description: "Called whenever start or end date updates.",
      },
      {
        name: "formatValue",
        type: "(value: DateRangeValue) => string",
        description: "Optional formatter for trigger button display text.",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: '"Select date range"',
        description: "Displayed when no start date is selected.",
      },
    ],
    notes: [
      "Popover closes automatically once both start and end dates are picked.",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "placeholder", value: String(values.placeholder || "Select date range"), defaultValue: "Select date range" },
      ]);
      return `${importLine(["DateRangePicker"])}\n\nexport function Example() {\n  return ${selfClosingTag("DateRangePicker", propsStr)};\n}`;
    },
  },
  {
    slug: "date-time-picker",
    name: "DateTimePicker",
    category: "Data Entry",
    summary:
      "Combined local date and 24-hour time picker that always emits valid YYYY-MM-DDTHH:mm timestamps.",
    imports: ["DateTimePicker", "Label"],
    defaultValues: {
      allowTextInput: true,
      disabled: false,
    },
    controls: [
      { type: "boolean", name: "allowTextInput", label: "Allow keyboard typing" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "Local datetime string in YYYY-MM-DDTHH:mm format.",
      },
      {
        name: "allowTextInput",
        type: "boolean",
        defaultValue: "true",
        description: "Enables typing directly into the datetime-local input.",
      },
      {
        name: "onChange",
        type: "ChangeEventHandler<HTMLInputElement>",
        description: "Called with a valid YYYY-MM-DDTHH:mm value.",
      },
    ],
    notes: [
      "Choosing a date first defaults the time to 00:00, and choosing a time first defaults the date to today (local).",
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "id", value: "deploy-at" },
        { name: "defaultValue", value: "2026-12-04T09:30" },
        { name: "allowTextInput", value: values.allowTextInput, defaultValue: true },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["DateTimePicker", "Label"])}\n\nexport function Example() {\n  return (\n    <div>\n      <Label htmlFor="deploy-at">Scheduled Deploy</Label>\n      ${selfClosingTag("DateTimePicker", propsStr)}\n    </div>\n  );\n}`;
    },
  },
  {
    slug: "month-picker",
    name: "MonthPicker",
    category: "Data Entry",
    summary:
      "Compact YYYY-MM month selector with quick year-range navigation inside a themed popover.",
    imports: ["MonthPicker", "Label"],
    defaultValues: {
      allowTextInput: true,
      disabled: false,
    },
    controls: [
      { type: "boolean", name: "allowTextInput", label: "Allow keyboard typing" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "Selected month string (YYYY-MM).",
      },
      {
        name: "allowTextInput",
        type: "boolean",
        defaultValue: "true",
        description: "Permits direct keyboard input.",
      },
    ],
    notes: ["Click the year header inside the popover to jump across 12-year ranges."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "id", value: "billing-month" },
        { name: "defaultValue", value: "2026-12" },
        { name: "allowTextInput", value: values.allowTextInput, defaultValue: true },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["MonthPicker", "Label"])}\n\nexport function Example() {\n  return (\n    <div>\n      <Label htmlFor="billing-month">Billing Month</Label>\n      ${selfClosingTag("MonthPicker", propsStr)}\n    </div>\n  );\n}`;
    },
  },
  {
    slug: "time-picker",
    name: "TimePicker",
    category: "Data Entry",
    summary:
      "24-hour HH:mm time picker with dual scrollable hour/minute columns inside a themed popover.",
    imports: ["TimePicker", "Label"],
    defaultValues: {
      allowTextInput: true,
      disabled: false,
    },
    controls: [
      { type: "boolean", name: "allowTextInput", label: "Allow keyboard typing" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "24-hour time string (HH:mm).",
      },
      {
        name: "allowTextInput",
        type: "boolean",
        defaultValue: "true",
        description: "Permits direct keyboard entry.",
      },
    ],
    notes: ["Uses accessible aria-pressed states for the active hour and minute."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "id", value: "standup-time" },
        { name: "defaultValue", value: "09:30" },
        { name: "allowTextInput", value: values.allowTextInput, defaultValue: true },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["TimePicker", "Label"])}\n\nexport function Example() {\n  return (\n    <div>\n      <Label htmlFor="standup-time">Standup Time</Label>\n      ${selfClosingTag("TimePicker", propsStr)}\n    </div>\n  );\n}`;
    },
  },
  {
    slug: "time-range-picker",
    name: "TimeRangePicker",
    category: "Data Entry",
    summary:
      "Start and end time range picker with dual hour/minute panels and themed Done action.",
    imports: ["TimeRangePicker"],
    defaultValues: {
      placeholder: "Select office hours",
    },
    controls: [{ type: "text", name: "placeholder", label: "Placeholder" }],
    props: [
      {
        name: "value / defaultValue",
        type: "{ start?: string; end?: string }",
        description: "Controlled or initial HH:mm time range.",
      },
      {
        name: "onChange",
        type: "(value: TimeRangeValue) => void",
        description: "Called whenever start or end time changes.",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: '"Select time range"',
        description: "Displayed when no time range is chosen.",
      },
    ],
    notes: ["Click Done or press Escape to dismiss the time range popover."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "placeholder", value: String(values.placeholder || "Select time range"), defaultValue: "Select time range" },
      ]);
      return `${importLine(["TimeRangePicker"])}\n\nexport function Example() {\n  return ${selfClosingTag("TimeRangePicker", propsStr)};\n}`;
    },
  },

  // --- Remaining Data Display ---
  {
    slug: "avatar",
    name: "Avatar",
    category: "Data Display",
    summary:
      "User or entity avatar supporting 6 sizes and automatic fallback initials when no image src is provided.",
    imports: ["Avatar"],
    defaultValues: {
      size: "lg",
      fallback: "DU",
    },
    controls: [
      { type: "select", name: "size", label: "Size", options: ["xs", "sm", "md", "lg", "xl", "2xl"] },
      { type: "text", name: "fallback", label: "Fallback text" },
    ],
    props: [
      { name: "src", type: "string", description: "Optional avatar image URL." },
      { name: "alt", type: "string", description: "Accessible image description." },
      { name: "fallback", type: "ReactNode", description: "Initials or icon displayed when src is absent or fails." },
      { name: "size", type: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl"', defaultValue: '"md"', description: "Avatar diameter." },
    ],
    notes: ["Always provide fallback initials so avatars remain legible before images load."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "size", value: values.size, defaultValue: "md" },
        { name: "fallback", value: String(values.fallback || "DU") },
      ]);
      return `${importLine(["Avatar"])}\n\nexport function Example() {\n  return ${selfClosingTag("Avatar", propsStr)};\n}`;
    },
  },
  {
    slug: "list",
    name: "List",
    category: "Data Display",
    summary:
      "Semantic ordered and unordered list container with configurable markers, spacing, and custom marker renderers.",
    imports: ["List", "ListItem"],
    defaultValues: {
      type: "unordered",
      marker: "disc",
      spacing: "md",
    },
    controls: [
      { type: "select", name: "type", label: "List type", options: ["unordered", "ordered"] },
      { type: "select", name: "marker", label: "Marker", options: ["default", "disc", "circle", "square", "decimal", "none"] },
      { type: "select", name: "spacing", label: "Spacing", options: ["none", "sm", "md", "lg"] },
    ],
    props: [
      { name: "type", type: '"unordered" | "ordered"', defaultValue: '"unordered"', description: "Renders <ul> or <ol>." },
      { name: "marker", type: '"default" | "none" | "disc" | "circle" | "square" | "decimal" | "lower-alpha" | "upper-alpha" | "lower-roman" | "upper-roman" | "custom"', defaultValue: '"default"', description: "Bullet or numbering marker style." },
      { name: "spacing", type: '"none" | "sm" | "md" | "lg"', defaultValue: '"sm"', description: "Vertical spacing between ListItem children." },
      { name: "renderMarker", type: "(index: number) => ReactNode", description: 'Custom marker renderer when marker="custom".' },
    ],
    notes: ["Preserves native list semantics for screen readers."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "type", value: values.type, defaultValue: "unordered" },
        { name: "marker", value: values.marker, defaultValue: "default" },
        { name: "spacing", value: values.spacing, defaultValue: "sm" },
      ]);
      return `${importLine(["List", "ListItem"])}\n\nexport function Example() {\n  return (\n    ${tagWithProps("List", propsStr)}\n      <ListItem>Scoped CSS isolation</ListItem>\n      <ListItem>WCAG AA contrast tokens</ListItem>\n      <ListItem>SSR-ready ThemeProvider</ListItem>\n    </List>\n  );\n}`;
    },
  },
  {
    slug: "chart",
    name: "ChartContainer",
    category: "Data Display",
    summary:
      "Theme-aware Recharts composition wrapper with responsive container, styled tooltips, axes, and legends.",
    imports: ["ChartContainer", "ChartTooltip", "ChartTooltipContent", "ChartXAxis", "ChartYAxis", "BarChart", "Bar"],
    defaultValues: {
      accessibilityLayer: true,
    },
    controls: [{ type: "boolean", name: "accessibilityLayer", label: "Keyboard accessibility layer" }],
    props: [
      { name: "config", type: "ChartConfig", required: true, description: "Series labels and light/dark color definitions." },
      { name: "accessibilityLayer", type: "boolean", defaultValue: "true", description: "Enables Recharts keyboard navigation." },
      { name: "children", type: "ReactNode", required: true, description: "Recharts chart root (e.g. BarChart, LineChart, AreaChart)." },
    ],
    notes: ["Recharts primitives (BarChart, LineChart, Bar, etc.) are re-exported directly from dil-ui."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "accessibilityLayer", value: values.accessibilityLayer, defaultValue: true },
      ]);
      return `${importLine(["ChartContainer", "ChartTooltip", "ChartTooltipContent", "ChartXAxis", "ChartYAxis", "BarChart", "Bar"])}\n\nconst data = [\n  { quarter: "Q1", releases: 4 },\n  { quarter: "Q2", releases: 7 },\n  { quarter: "Q3", releases: 9 },\n];\n\nexport function Example() {\n  return (\n    <ChartContainer config={{ releases: { label: "Releases" } }} className="h-56 w-full"${propsStr ? ` ${propsStr}` : ""}>\n      <BarChart data={data}>\n        <ChartXAxis dataKey="quarter" />\n        <ChartYAxis />\n        <ChartTooltip content={<ChartTooltipContent />} />\n        <Bar dataKey="releases" fill="var(--dil-color-primary)" />\n      </BarChart>\n    </ChartContainer>\n  );\n}`;
    },
  },

  // --- Remaining Feedback ---
  {
    slug: "skeleton",
    name: "Skeleton",
    category: "Feedback",
    summary:
      "Animated loading placeholder supporting text, circle, and rect variants or wrapping children while loading.",
    imports: ["Skeleton"],
    defaultValues: {
      variant: "rect",
      loading: true,
    },
    controls: [
      { type: "select", name: "variant", label: "Variant", options: ["text", "circle", "rect"] },
      { type: "boolean", name: "loading", label: "Loading" },
    ],
    props: [
      { name: "variant", type: '"text" | "circle" | "rect"', defaultValue: '"rect"', description: "Placeholder shape preset." },
      { name: "loading", type: "boolean", defaultValue: "true", description: "When false, reveals wrapped children directly." },
      { name: "children", type: "ReactNode", description: "Optional content to mirror while loading." },
    ],
    notes: ["Wrap real content with loading={isLoading} to prevent layout shift (CLS)."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "variant", value: values.variant, defaultValue: "rect" },
        { name: "loading", value: values.loading, defaultValue: true },
        { name: "className", value: values.variant === "circle" ? "h-12 w-12" : "h-6 w-56" },
      ]);
      return `${importLine(["Skeleton"])}\n\nexport function Example() {\n  return ${selfClosingTag("Skeleton", propsStr)};\n}`;
    },
  },
  {
    slug: "toast",
    name: "Toast",
    category: "Feedback",
    summary:
      "Transient toast notification system powered by ToastProvider and useToast with semantic variants and positioning.",
    imports: ["Button", "ToastProvider", "useToast"],
    defaultValues: {
      variant: "success",
      title: "Release published",
    },
    controls: [
      { type: "select", name: "variant", label: "Toast variant", options: ["default", "success", "info", "warning", "error"] },
      { type: "text", name: "title", label: "Toast title" },
    ],
    props: [
      { name: "ToastProvider.position", type: '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"', defaultValue: '"bottom-right"', description: "Viewport anchor corner." },
      { name: "ToastProvider.duration", type: "number", defaultValue: "4000", description: "Auto-dismiss timeout in milliseconds." },
      { name: "useToast().toast", type: "(options: ToastOptions) => string", description: "Triggers a toast with title, description, and variant." },
    ],
    notes: ["Mount ToastProvider once near your ThemeProvider root."],
    buildSnippet: (values) => {
      const variant = String(values.variant || "success");
      const title = String(values.title || "Release published");
      return `${importLine(["Button", "ToastProvider", "useToast"])}\n\nfunction Trigger() {\n  const { toast } = useToast();\n  return (\n    <Button onClick={() => toast({ variant: "${variant}", title: "${title}", description: "Changes synced." })}>\n      Show Toast\n    </Button>\n  );\n}\n\nexport function Example() {\n  return (\n    <ToastProvider>\n      <Trigger />\n    </ToastProvider>\n  );\n}`;
    },
  },

  // --- Remaining Forms ---
  {
    slug: "checkbox",
    name: "Checkbox",
    category: "Forms",
    summary: "Theme-styled accessible boolean checkbox control.",
    imports: ["Checkbox"],
    defaultValues: {
      checked: true,
      disabled: false,
    },
    controls: [
      { type: "boolean", name: "checked", label: "Checked" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      { name: "checked / defaultChecked", type: "boolean", description: "Controlled or initial checked state." },
      { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "Fires when toggled." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables interaction." },
    ],
    notes: ["Wrap with a <label> or pair via htmlFor for a full 44px+ accessible hit target."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "defaultChecked", value: values.checked, defaultValue: false },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["Checkbox"])}\n\nexport function Example() {\n  return (\n    <label className="inline-flex items-center gap-2">\n      ${selfClosingTag("Checkbox", propsStr)}\n      <span>Enable strict contrast checks</span>\n    </label>\n  );\n}`;
    },
  },
  {
    slug: "radio",
    name: "Radio",
    category: "Forms",
    summary: "Single-choice radio input styled with active theme borders and focus outlines.",
    imports: ["Radio"],
    defaultValues: {
      disabled: false,
    },
    controls: [{ type: "boolean", name: "disabled", label: "Disabled" }],
    props: [
      { name: "name", type: "string", description: "Groups mutually exclusive Radio inputs." },
      { name: "checked / defaultChecked", type: "boolean", description: "Selected state." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables selection." },
    ],
    notes: ["Group related Radio buttons inside a <fieldset> with a <legend>."],
    buildSnippet: (values) => {
      const disabledAttr = values.disabled ? " disabled" : "";
      return `${importLine(["Radio"])}\n\nexport function Example() {\n  return (\n    <fieldset className="flex gap-4">\n      <label className="inline-flex items-center gap-2">\n        <Radio name="channel" value="stable" defaultChecked${disabledAttr} /> Stable\n      </label>\n      <label className="inline-flex items-center gap-2">\n        <Radio name="channel" value="next"${disabledAttr} /> Next\n      </label>\n    </fieldset>\n  );\n}`;
    },
  },
  {
    slug: "switch",
    name: "Switch",
    category: "Forms",
    summary: "Instant-effect toggle switch with smooth reduced-motion-safe thumb translation.",
    imports: ["Switch"],
    defaultValues: {
      checked: true,
      disabled: false,
    },
    controls: [
      { type: "boolean", name: "checked", label: "Checked" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      { name: "checked / defaultChecked", type: "boolean", description: "Controlled or initial toggle state." },
      { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "Called on toggle." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Prevents toggling." },
    ],
    notes: ["Use Switch for immediate settings and Checkbox for form submission choices."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "defaultChecked", value: values.checked, defaultValue: false },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["Switch"])}\n\nexport function Example() {\n  return (\n    <label className="inline-flex items-center gap-2">\n      ${selfClosingTag("Switch", propsStr)}\n      <span>Auto-sync theme mode</span>\n    </label>\n  );\n}`;
    },
  },
  {
    slug: "textarea",
    name: "TextArea",
    category: "Forms",
    summary: "Resizable multi-line text input styled with --dil-* surface, border, and focus tokens.",
    imports: ["Label", "TextArea"],
    defaultValues: {
      rows: 4,
      placeholder: "Write release notes...",
      disabled: false,
    },
    controls: [
      { type: "range", name: "rows", label: "Rows", min: 2, max: 8, step: 1 },
      { type: "text", name: "placeholder", label: "Placeholder" },
      { type: "boolean", name: "disabled", label: "Disabled" },
    ],
    props: [
      { name: "rows", type: "number", description: "Visible line height count." },
      { name: "placeholder", type: "string", description: "Hint displayed when empty." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables editing." },
    ],
    notes: ["Need bold, italic, links, and live preview? Use RichTextEditor instead."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "id", value: "notes" },
        { name: "rows", value: Number(values.rows) },
        { name: "placeholder", value: String(values.placeholder || "") || undefined },
        { name: "disabled", value: values.disabled, defaultValue: false },
      ]);
      return `${importLine(["Label", "TextArea"])}\n\nexport function Example() {\n  return (\n    <div>\n      <Label htmlFor="notes">Notes</Label>\n      ${selfClosingTag("TextArea", propsStr)}\n    </div>\n  );\n}`;
    },
  },

  // --- Remaining Navigation, Overlays & UI ---
  {
    slug: "collapsible",
    name: "Collapsible",
    category: "Navigation & Overlays",
    summary: "Single expandable/collapsible disclosure primitive for progressive content reveal.",
    imports: ["Collapsible", "CollapsibleTrigger", "CollapsibleContent"],
    defaultValues: {
      defaultOpen: true,
    },
    controls: [{ type: "boolean", name: "defaultOpen", label: "Open by default" }],
    props: [
      { name: "open / defaultOpen", type: "boolean", description: "Controlled or initial expanded state." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when toggled." },
      { name: "CollapsibleContent.forceMount", type: "boolean", description: "Keeps content mounted in the DOM when collapsed." },
    ],
    notes: ["Use Accordion when coordinating multiple sibling disclosure sections."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "defaultOpen", value: values.defaultOpen, defaultValue: false },
      ]);
      return `${importLine(["Collapsible", "CollapsibleTrigger", "CollapsibleContent"])}\n\nexport function Example() {\n  return (\n    ${tagWithProps("Collapsible", propsStr)}\n      <CollapsibleTrigger>Toggle details</CollapsibleTrigger>\n      <CollapsibleContent>Progressive disclosure content.</CollapsibleContent>\n    </Collapsible>\n  );\n}`;
    },
  },
  {
    slug: "loading-bar",
    name: "LoadingBar",
    category: "Feedback",
    summary: "Linear determinate or indeterminate progress indicator in primary, secondary, success, or info tones.",
    imports: ["LoadingBar"],
    defaultValues: {
      variant: "primary",
      value: 65,
      indeterminate: false,
    },
    controls: [
      { type: "select", name: "variant", label: "Variant", options: ["primary", "secondary", "success", "info"] },
      { type: "range", name: "value", label: "Value", min: 0, max: 100, step: 5 },
      { type: "boolean", name: "indeterminate", label: "Indeterminate" },
    ],
    props: [
      { name: "value", type: "number", description: "Current progress value when determinate." },
      { name: "max", type: "number", defaultValue: "100", description: "Upper bound." },
      { name: "indeterminate", type: "boolean", defaultValue: "false", description: "Plays continuous loading animation." },
      { name: "variant", type: '"primary" | "secondary" | "success" | "info"', defaultValue: '"primary"', description: "Fill color token." },
    ],
    notes: ["Respects prefers-reduced-motion automatically."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "variant", value: values.variant, defaultValue: "primary" },
        { name: "value", value: values.indeterminate ? undefined : Number(values.value) },
        { name: "indeterminate", value: values.indeterminate, defaultValue: false },
        { name: "label", value: "Syncing workspace" },
      ]);
      return `${importLine(["LoadingBar"])}\n\nexport function Example() {\n  return ${selfClosingTag("LoadingBar", propsStr)};\n}`;
    },
  },
  {
    slug: "neo-navbar",
    name: "NeoNavbar",
    category: "Navigation & Overlays",
    summary:
      "Responsive top navigation bar with accessible mobile drawer, Escape focus restoration, and active route indicators.",
    imports: ["NeoNavbar", "type NeoNavbarItem"],
    defaultValues: {
      menuLabel: "Toggle navigation menu",
    },
    controls: [{ type: "text", name: "menuLabel", label: "Mobile toggle aria-label" }],
    props: [
      { name: "brand", type: "ReactNode", description: "Leading brand logo or title." },
      { name: "items", type: "NeoNavbarItem[]", required: true, description: "Links/buttons with label, href, active, and onClick." },
      { name: "actions / mobileActions", type: "ReactNode", description: "Optional trailing actions for desktop and mobile drawer." },
      { name: "menuOpen / onMenuOpenChange", type: "boolean / (open: boolean) => void", description: "Optional controlled mobile drawer state." },
    ],
    notes: ["Closed mobile drawers are hidden from layout so they never cause horizontal overflow under backdrop-filter headers."],
    buildSnippet: (values) => {
      const menuLabel = String(values.menuLabel || "Toggle navigation menu");
      return `${importLine(["NeoNavbar", "type NeoNavbarItem"])}\n\nconst items: NeoNavbarItem[] = [\n  { label: "Home", href: "#", active: true },\n  { label: "Docs", href: "#docs" },\n];\n\nexport function Example() {\n  return <NeoNavbar brand={<strong>App</strong>} items={items} menuLabel="${menuLabel}" />;\n}`;
    },
  },
  {
    slug: "neo-sidebar",
    name: "NeoSidebar",
    category: "Navigation & Overlays",
    summary: "Vertical navigation sidebar with brand header, primary/bottom item groups, and footer slot.",
    imports: ["NeoSidebar", "type NeoSidebarItem"],
    defaultValues: {
      brandLabel: "Workspace",
    },
    controls: [{ type: "text", name: "brandLabel", label: "Brand label" }],
    props: [
      { name: "brand", type: "ReactNode", description: "Top brand heading or logo." },
      { name: "items", type: "NeoSidebarItem[]", required: true, description: "Primary navigation links." },
      { name: "bottomItems", type: "NeoSidebarItem[]", description: "Secondary bottom links." },
      { name: "footer", type: "ReactNode", description: "Footer metadata or user card." },
    ],
    notes: ["Combines cleanly with NeoNavbar for multi-view dashboards."],
    buildSnippet: (values) => {
      const brandLabel = String(values.brandLabel || "Workspace");
      return `${importLine(["NeoSidebar", "type NeoSidebarItem"])}\n\nconst items: NeoSidebarItem[] = [\n  { label: "Overview", href: "#overview", active: true },\n  { label: "Settings", href: "#settings" },\n];\n\nexport function Example() {\n  return <NeoSidebar brand={<strong>${brandLabel}</strong>} items={items} />;\n}`;
    },
  },
  {
    slug: "pattern-background",
    name: "PatternBackground",
    category: "Effects",
    summary: "Decorative dot or grid backdrop driven by theme border tokens with adjustable spacing and opacity.",
    imports: ["PatternBackground"],
    defaultValues: {
      variant: "dots",
      spacing: 24,
      opacity: 0.35,
    },
    controls: [
      { type: "select", name: "variant", label: "Pattern", options: ["dots", "grid"] },
      { type: "range", name: "spacing", label: "Spacing (px)", min: 12, max: 48, step: 4 },
      { type: "range", name: "opacity", label: "Opacity", min: 0.1, max: 0.8, step: 0.05 },
    ],
    props: [
      { name: "variant", type: '"dots" | "grid"', defaultValue: '"dots"', description: "Background texture pattern." },
      { name: "spacing", type: "number", defaultValue: "24", description: "Grid cell size in pixels." },
      { name: "dotSize", type: "number", defaultValue: "1.5", description: "Dot radius for dots variant." },
      { name: "opacity", type: "number", defaultValue: "0.3", description: "Pattern opacity." },
    ],
    notes: ["Place inside a relative overflow-hidden container with pointer-events-none."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "variant", value: values.variant, defaultValue: "dots" },
        { name: "spacing", value: Number(values.spacing), defaultValue: 24 },
        { name: "opacity", value: Number(values.opacity), defaultValue: 0.3 },
      ]);
      return `${importLine(["PatternBackground"])}\n\nexport function Example() {\n  return (\n    <div className="relative h-40 overflow-hidden rounded-lg border">\n      ${selfClosingTag("PatternBackground", propsStr)}\n    </div>\n  );\n}`;
    },
  },
  {
    slug: "surface-overlay",
    name: "SurfaceOverlay",
    category: "Effects",
    summary:
      "Reduced-motion-safe decorative surface overlay supporting scanlines, precision corner brackets, and radial vignette driven strictly by --dil-* tokens.",
    imports: ["SurfaceOverlay"],
    defaultValues: {
      variant: "corners",
      tone: "primary",
      opacity: 0.4,
      animated: false,
    },
    controls: [
      { type: "select", name: "variant", label: "Variant", options: ["scanlines", "corners", "vignette"] },
      { type: "select", name: "tone", label: "Corner tone", options: ["primary", "border", "text"] },
      { type: "range", name: "opacity", label: "Opacity", min: 0.05, max: 0.8, step: 0.05 },
      { type: "boolean", name: "animated", label: "Animated (scanlines)" },
    ],
    props: [
      { name: "variant", type: '"scanlines" | "corners" | "vignette"', defaultValue: '"scanlines"', description: "Decorative overlay treatment." },
      { name: "tone", type: '"primary" | "border" | "text"', defaultValue: '"primary"', description: 'Token tone for variant="corners".' },
      { name: "opacity", type: "number", description: "Layer opacity between 0 and 1." },
      { name: "cornerSize / cornerThickness / cornerInset", type: "number", defaultValue: "20 / 2 / 12", description: 'Corner bracket geometry in pixels for variant="corners".' },
      { name: "animated", type: "boolean", defaultValue: "false", description: "Opt-in subtle pulse automatically disabled under prefers-reduced-motion." },
    ],
    notes: [
      'Always renders aria-hidden="true" and pointer-events-none inside a relative parent container.',
    ],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "variant", value: values.variant, defaultValue: "scanlines" },
        { name: "tone", value: values.variant === "corners" ? values.tone : undefined, defaultValue: "primary" },
        { name: "opacity", value: Number(values.opacity) },
        { name: "animated", value: values.variant === "scanlines" ? values.animated : undefined, defaultValue: false },
      ]);
      return `${importLine(["SurfaceOverlay"])}\n\nexport function Example() {\n  return (\n    <div className="relative h-40 overflow-hidden rounded-lg border">\n      ${selfClosingTag("SurfaceOverlay", propsStr)}\n    </div>\n  );\n}`;
    },
  },

  // --- Remaining Effects ---
  {
    slug: "counter",
    name: "Counter",
    category: "Effects",
    summary: "Animated numeric <output> counter supporting prefix and suffix formatting for KPI metrics.",
    imports: ["Counter"],
    defaultValues: {
      value: 107,
      prefix: "",
      suffix: " tests",
    },
    controls: [
      { type: "range", name: "value", label: "Target value", min: 10, max: 500, step: 10 },
      { type: "text", name: "prefix", label: "Prefix" },
      { type: "text", name: "suffix", label: "Suffix" },
    ],
    props: [
      { name: "value", type: "number", required: true, description: "Target number to animate toward." },
      { name: "prefix", type: "string", description: 'Leading string (e.g. "$", "+").' },
      { name: "suffix", type: "string", description: 'Trailing unit (e.g. "%", "+").' },
    ],
    notes: ["Renders a semantic <output> element for numeric readouts."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "value", value: Number(values.value) },
        { name: "prefix", value: String(values.prefix || "") || undefined },
        { name: "suffix", value: String(values.suffix || "") || undefined },
      ]);
      return `${importLine(["Counter"])}\n\nexport function Example() {\n  return ${selfClosingTag("Counter", propsStr)};\n}`;
    },
  },
  {
    slug: "gradient-text",
    name: "GradientText",
    category: "Effects",
    summary: "Inline text span styled with a theme-aware gradient clip.",
    imports: ["GradientText"],
    defaultValues: {
      text: "Multi-theme React 19 UI",
    },
    controls: [{ type: "text", name: "text", label: "Text" }],
    props: [
      { name: "gradientClassName", type: "string", description: "Optional custom gradient utility classes." },
      { name: "children", type: "ReactNode", required: true, description: "Text content." },
    ],
    notes: ["Use on large display headlines to keep text legible in both light and dark modes."],
    buildSnippet: (values) => {
      const text = String(values.text || "Multi-theme React 19 UI");
      return `${importLine(["GradientText"])}\n\nexport function Example() {\n  return <GradientText className="text-2xl font-bold">${text}</GradientText>;\n}`;
    },
  },
  {
    slug: "marquee",
    name: "Marquee",
    category: "Effects",
    summary: "Seamless horizontal or vertical looping ticker with pause-on-hover and reduced-motion support.",
    imports: ["Badge", "Marquee"],
    defaultValues: {
      duration: 18,
      pauseOnHover: true,
    },
    controls: [
      { type: "range", name: "duration", label: "Duration (s)", min: 6, max: 36, step: 2 },
      { type: "boolean", name: "pauseOnHover", label: "Pause on hover" },
    ],
    props: [
      { name: "duration", type: "number", defaultValue: "20", description: "Seconds per full loop cycle." },
      { name: "orientation", type: '"horizontal" | "vertical"', defaultValue: '"horizontal"', description: "Scroll axis." },
      { name: "pauseOnHover", type: "boolean", defaultValue: "false", description: "Pauses scrolling while hovered." },
    ],
    notes: ["Ideal for technology stacks, partner logos, or live capability strips."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "duration", value: Number(values.duration), defaultValue: 20 },
        { name: "pauseOnHover", value: values.pauseOnHover, defaultValue: false },
      ]);
      return `${importLine(["Badge", "Marquee"])}\n\nexport function Example() {\n  return (\n    ${tagWithProps("Marquee", propsStr)}\n      <Badge variant="outline">React 19</Badge>\n      <Badge variant="outline">TypeScript</Badge>\n      <Badge variant="outline">Tailwind v4</Badge>\n      <Badge variant="outline">WCAG AA</Badge>\n    </Marquee>\n  );\n}`;
    },
  },
  {
    slug: "text-hover",
    name: "TextHover",
    category: "Effects",
    summary: "Interactive inline label that smoothly swaps text on hover or keyboard focus.",
    imports: ["TextHover"],
    defaultValues: {
      text: "Hover or focus me",
      hoverText: "dil-ui@1.1.0 ready",
    },
    controls: [
      { type: "text", name: "text", label: "Default text" },
      { type: "text", name: "hoverText", label: "Hover text" },
    ],
    props: [
      { name: "text", type: "string", required: true, description: "Resting label." },
      { name: "hoverText", type: "string", required: true, description: "Label revealed on hover." },
    ],
    notes: ["Keep both labels similar in length so surrounding copy does not reflow."],
    buildSnippet: (values) => {
      const propsStr = formatJsxProps([
        { name: "text", value: String(values.text || "Hover me") },
        { name: "hoverText", value: String(values.hoverText || "Hello!") },
      ]);
      return `${importLine(["TextHover"])}\n\nexport function Example() {\n  return ${selfClosingTag("TextHover", propsStr)};\n}`;
    },
  },
];
