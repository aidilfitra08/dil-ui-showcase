import { useEffect, useState, type ReactNode } from "react";
import {
  Badge,
  Button,
  NeoNavbar,
  Select,
  ThemeProvider,
  useTheme,
  type NeoNavbarItem,
} from "dil-ui";

import {
  DEFAULT_THEME_PREFERENCE,
  THEME_STORAGE_KEY,
  parseStoredThemePreference,
  type StoredThemePreference,
} from "../lib/component-docs";
import {
  MODE_OPTIONS,
  PRESET_META,
  type ModeOption,
  type PresetId,
} from "../lib/showcase-data";

export function usePersistedTheme() {
  const [preference, setPreference] = useState<StoredThemePreference>(
    DEFAULT_THEME_PREFERENCE,
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = parseStoredThemePreference(
        window.localStorage.getItem(THEME_STORAGE_KEY),
      );
      setPreference(stored);
    } catch {
      // Ignore storage access failures in private browsing.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(preference));
    } catch {
      // Ignore storage write failures.
    }
  }, [preference, hydrated]);

  const setPreset = (preset: PresetId) =>
    setPreference((prev) => ({ ...prev, preset }));

  const setMode = (mode: ModeOption) =>
    setPreference((prev) => ({ ...prev, mode }));

  return {
    preset: preference.preset,
    mode: preference.mode,
    setPreset,
    setMode,
  };
}

function DocumentThemeSync({ preset }: { preset: PresetId }) {
  const { resolvedMode, tokens } = useTheme();

  useEffect(() => {
    document.documentElement.dataset.dilTheme = preset;
    document.documentElement.dataset.dilMode = resolvedMode;
    document.documentElement.style.colorScheme = resolvedMode;
    document.body.style.backgroundColor = tokens.colors.background;
    document.body.style.color = tokens.colors.text;
  }, [preset, resolvedMode, tokens]);

  return null;
}

function ThemeToolbar({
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
  const { resolvedMode } = useTheme();

  return (
    <div className="border-b border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--dil-color-muted-text)]">
          <Badge variant="secondary">
            {preset} · {resolvedMode}
          </Badge>
          <span className="hidden sm:inline">
            Theme selection persists across all documentation pages.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            aria-label="Theme preset"
            value={preset}
            onChange={(event) => onPresetChange(event.target.value as PresetId)}
            className="w-auto min-w-[10.5rem] py-1 text-xs"
          >
            {PRESET_META.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </Select>

          <div
            role="group"
            aria-label="Color mode"
            className="inline-flex items-center gap-1"
          >
            {MODE_OPTIONS.map((option) => (
              <Button
                key={option}
                type="button"
                size="xs"
                variant={mode === option ? "primary" : "outline"}
                aria-pressed={mode === option}
                onClick={() => onModeChange(option)}
              >
                {option[0].toUpperCase() + option.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface ShowcaseShellProps {
  activeNav: "overview" | "components";
  showThemeToolbar?: boolean;
  navItems?: NeoNavbarItem[];
  children: ReactNode;
}

export default function ShowcaseShell({
  activeNav,
  showThemeToolbar = true,
  navItems,
  children,
}: ShowcaseShellProps) {
  const { preset, mode, setPreset, setMode } = usePersistedTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const items: NeoNavbarItem[] = navItems ?? [
    { href: "/", label: "Overview", active: activeNav === "overview" },
    {
      href: "/components",
      label: "Components",
      active: activeNav === "components",
    },
    { href: "/isolation", label: "CSS Isolation" },
    { href: "/llms.txt", label: "llms.txt" },
  ];

  return (
    <ThemeProvider theme={preset} mode={mode}>
      <DocumentThemeSync preset={preset} />
      <div className="showcase-shell flex min-h-screen flex-col">
        <header className="sticky top-0 z-40 border-b border-[var(--dil-color-border)] bg-[var(--dil-color-overlay)] backdrop-blur-md">
          <NeoNavbar
            brand={
              <a
                href="/"
                className="showcase-mono inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[var(--dil-color-text)] no-underline"
              >
                <span className="rounded-[var(--dil-radius-xs)] bg-[var(--dil-color-primary)] px-2 py-0.5 text-sm text-[var(--dil-color-primary-foreground)]">
                  dil-ui
                </span>
                <span className="text-xs font-medium text-[var(--dil-color-muted-text)]">
                  v1.1.0
                </span>
              </a>
            }
            items={items}
            menuLabel="Toggle navigation menu"
            menuOpen={menuOpen}
            onMenuOpenChange={setMenuOpen}
            className="mx-auto max-w-6xl px-4 sm:px-6"
          />
        </header>

        {showThemeToolbar ? (
          <ThemeToolbar
            preset={preset}
            mode={mode}
            onPresetChange={setPreset}
            onModeChange={setMode}
          />
        ) : null}

        <div className="flex-1">{children}</div>

        <footer className="border-t border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] py-8">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-[var(--dil-color-muted-text)] sm:px-6">
            <p>
              Built with <strong>Astro 5</strong> + <strong>React 19</strong>{" "}
              consuming <code className="showcase-mono">dil-ui@1.1.0</code> from
              npm.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/"
                className="font-semibold text-[var(--dil-color-primary-text)] underline-offset-4 hover:underline"
              >
                Overview
              </a>
              <a
                href="/components"
                className="font-semibold text-[var(--dil-color-primary-text)] underline-offset-4 hover:underline"
              >
                Component Docs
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
    </ThemeProvider>
  );
}
