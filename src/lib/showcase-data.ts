export const PRESET_IDS = [
  "editorial",
  "minimal",
  "nordic",
  "neobrutalism",
  "glassmorphism",
  "retroterminal",
] as const;

export type PresetId = (typeof PRESET_IDS)[number];

export interface PresetMeta {
  id: PresetId;
  label: string;
  tagline: string;
  vibe: string;
}

export const PRESET_META: ReadonlyArray<PresetMeta> = [
  {
    id: "editorial",
    label: "Editorial",
    tagline: "Warm alabaster paper, charcoal ink, hairline borders, and serif headings.",
    vibe: "Swiss / Publication",
  },
  {
    id: "minimal",
    label: "Minimal",
    tagline: "Monochrome zinc & slate surfaces with sharp ink contrast and clean hairline borders.",
    vibe: "SaaS / Developer",
  },
  {
    id: "nordic",
    label: "Nordic",
    tagline: "Calm stone-mist surfaces, deep spruce primary, warm clay secondary, and soft radii.",
    vibe: "Forest / Calm",
  },
  {
    id: "neobrutalism",
    label: "Neo-Brutalism",
    tagline: "High-impact yellow & pink fills, heavy black borders, and crisp offset shadows.",
    vibe: "Bold / High-Contrast",
  },
  {
    id: "glassmorphism",
    label: "Glassmorphism",
    tagline: "Frosted translucent layers with backdrop blur, teal accents, and soft depth.",
    vibe: "Airy / Translucent",
  },
  {
    id: "retroterminal",
    label: "Retro Terminal",
    tagline: "Phosphor green & amber CRT console aesthetics with monospace rhythm.",
    vibe: "CRT / Monospace",
  },
];

export const MODE_OPTIONS = ["system", "light", "dark"] as const;
export type ModeOption = (typeof MODE_OPTIONS)[number];

export function isPresetId(value: unknown): value is PresetId {
  return typeof value === "string" && (PRESET_IDS as readonly string[]).includes(value);
}

export interface TerminalCommandResult {
  clear: boolean;
  output: string;
}

export function evaluateTerminalCommand(
  rawInput: string,
  activePreset: PresetId,
  resolvedMode: "light" | "dark",
): TerminalCommandResult {
  const command = rawInput.trim().toLowerCase();
  if (!command) {
    return { clear: false, output: "" };
  }

  switch (command) {
    case "help":
      return {
        clear: false,
        output: "Available commands: help, version, presets, theme, clear",
      };
    case "version":
      return {
        clear: false,
        output: "dil-ui@1.2.0 running inside Astro 5 + React 19 islands",
      };
    case "presets":
      return {
        clear: false,
        output: `Built-in presets: ${PRESET_IDS.join(", ")}`,
      };
    case "theme":
      return {
        clear: false,
        output: `Active theme: ${activePreset} (${resolvedMode} mode)`,
      };
    case "clear":
      return { clear: true, output: "" };
    default:
      return {
        clear: false,
        output: `Unknown command "${rawInput.trim()}". Type "help" to list commands.`,
      };
  }
}
