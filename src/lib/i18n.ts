export const SUPPORTED_LOCALES = ["en", "id"] as const;
export type ShowcaseLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: ShowcaseLocale = "en";
export const LOCALE_STORAGE_KEY = "dil-ui-showcase:locale";

export function isLocale(value: unknown): value is ShowcaseLocale {
  return (
    typeof value === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}

export function parseStoredLocale(
  raw: string | null | undefined,
): ShowcaseLocale {
  if (!raw) return DEFAULT_LOCALE;
  const normalized = raw.trim().toLowerCase();
  return isLocale(normalized) ? normalized : DEFAULT_LOCALE;
}

export function resolveLocaleFromSearch(search: string): ShowcaseLocale | null {
  if (!search) return null;
  const params = new URLSearchParams(search);
  const lang = params.get("lang")?.trim().toLowerCase();
  return isLocale(lang) ? lang : null;
}

export interface ShowcaseMessages {
  navOverview: string;
  navComponents: string;
  navApiDocs: string;
  navIsolation: string;
  navTokens: string;
  navActions: string;
  navMedia: string;
  navForms: string;
  navOverlays: string;
  navEffects: string;
  heroTitle: string;
  heroSubtitlePrefix: string;
  heroSubtitleSuffix: string;
  heroBrowseDocs: string;
  heroInspectIsolation: string;
  copyLabel: string;
  copiedLabel: string;
  themeControlsTitle: string;
  themePresetLabel: string;
  colorModeLabel: string;
  modeSystem: string;
  modeLight: string;
  modeDark: string;
  themePersistHint: string;
  languageLabel: string;
  componentsBadge: string;
  componentsCountLabel: string;
  componentsHeading: string;
  componentsSubtitle: string;
  searchLabel: string;
  searchPlaceholder: string;
  shownLabel: string;
  clearFilters: string;
  noMatchesTitle: string;
  resetFilters: string;
  docsLinkLabel: string;
  allCategories: string;
  interactivePlayground: string;
  resetProps: string;
  propControls: string;
  liveSync: string;
  copyableSnippet: string;
  copyTsx: string;
  copyImport: string;
  apiReference: string;
  propCol: string;
  typeCol: string;
  defaultCol: string;
  descCol: string;
  a11yNotesHeading: string;
  bestPractices: string;
  previousComponent: string;
  nextComponent: string;
  footerBuiltWith: string;
  footerConsuming: string;
  footerFromNpm: string;
}

export const SHOWCASE_MESSAGES: Record<ShowcaseLocale, ShowcaseMessages> = {
  en: {
    navOverview: "Overview",
    navComponents: "Components",
    navApiDocs: "API Docs",
    navIsolation: "CSS Isolation",
    navTokens: "Tokens",
    navActions: "Actions",
    navMedia: "Media",
    navForms: "Forms",
    navOverlays: "Overlays",
    navEffects: "Effects",
    heroTitle: "Multi-theme React 19 primitives, zero host CSS leaks.",
    heroSubtitlePrefix: "This standalone Astro application installs",
    heroSubtitleSuffix:
      "directly from npm—showcasing all 49 components, 6 WCAG AA built-in presets, zero-HTML rich text, hardened pickers, decorative surface overlays, and AI-ready llms.txt docs.",
    heroBrowseDocs: "Browse API Docs",
    heroInspectIsolation: "Inspect CSS Isolation",
    copyLabel: "Copy",
    copiedLabel: "Copied",
    themeControlsTitle: "Live Theme Controls",
    themePresetLabel: "Theme Preset",
    colorModeLabel: "Color Mode",
    modeSystem: "System",
    modeLight: "Light",
    modeDark: "Dark",
    themePersistHint: "Theme & language persist across all documentation pages.",
    languageLabel: "Language",
    componentsBadge: "API Explorer",
    componentsCountLabel: "Documented Components",
    componentsHeading: "Component API & Interactive Playgrounds",
    componentsSubtitle:
      "Explore every dil-ui@1.2.0 component with live prop controls, copy-ready TSX snippets, and typed API tables across all six built-in themes.",
    searchLabel: "Search components or props",
    searchPlaceholder: "Try Button, RichText, SurfaceOverlay, DatePicker, Combobox...",
    shownLabel: "shown",
    clearFilters: "Clear filters",
    noMatchesTitle: "No matching components",
    resetFilters: "Reset filters",
    docsLinkLabel: "Docs",
    allCategories: "All",
    interactivePlayground: "Interactive Playground",
    resetProps: "Reset props",
    propControls: "Prop Controls",
    liveSync: "Live Sync",
    copyableSnippet: "Copyable TSX Snippet",
    copyTsx: "Copy TSX",
    copyImport: "Copy import",
    apiReference: "API Reference",
    propCol: "Prop",
    typeCol: "Type",
    defaultCol: "Default",
    descCol: "Description",
    a11yNotesHeading: "Accessibility & Usage Notes",
    bestPractices: "Best practices",
    previousComponent: "Previous component",
    nextComponent: "Next component",
    footerBuiltWith: "Built with",
    footerConsuming: "consuming",
    footerFromNpm: "from npm.",
  },
  id: {
    navOverview: "Ringkasan",
    navComponents: "Komponen",
    navApiDocs: "Dok. API",
    navIsolation: "Isolasi CSS",
    navTokens: "Token",
    navActions: "Aksi",
    navMedia: "Media",
    navForms: "Formulir",
    navOverlays: "Overlay",
    navEffects: "Efek",
    heroTitle: "Primitif React 19 multi-tema, tanpa kebocoran CSS host.",
    heroSubtitlePrefix: "Aplikasi Astro mandiri ini memasang",
    heroSubtitleSuffix:
      "langsung dari npm—menampilkan 49 komponen, 6 preset bawaan WCAG AA, teks terformat tanpa HTML, picker yang disempurnakan, overlay permukaan dekoratif, dan dokumentasi llms.txt siap AI.",
    heroBrowseDocs: "Jelajahi Dok. API",
    heroInspectIsolation: "Uji Isolasi CSS",
    copyLabel: "Salin",
    copiedLabel: "Tersalin",
    themeControlsTitle: "Kontrol Tema Langsung",
    themePresetLabel: "Preset Tema",
    colorModeLabel: "Mode Warna",
    modeSystem: "Sistem",
    modeLight: "Terang",
    modeDark: "Gelap",
    themePersistHint: "Pilihan tema & bahasa tersimpan di seluruh halaman dokumentasi.",
    languageLabel: "Bahasa",
    componentsBadge: "Penjelajah API",
    componentsCountLabel: "Komponen Terdokumentasi",
    componentsHeading: "API Komponen & Playground Interaktif",
    componentsSubtitle:
      "Jelajahi seluruh komponen dil-ui@1.2.0 dengan kontrol prop langsung, cuplikan TSX siap salin, dan tabel API bertipe di semua enam tema bawaan.",
    searchLabel: "Cari komponen atau prop",
    searchPlaceholder: "Coba Button, RichText, SurfaceOverlay, DatePicker, Combobox...",
    shownLabel: "ditampilkan",
    clearFilters: "Hapus filter",
    noMatchesTitle: "Tidak ada komponen yang cocok",
    resetFilters: "Atur ulang filter",
    docsLinkLabel: "Dok",
    allCategories: "Semua",
    interactivePlayground: "Playground Interaktif",
    resetProps: "Atur ulang prop",
    propControls: "Kontrol Prop",
    liveSync: "Sinkron Langsung",
    copyableSnippet: "Cuplikan TSX Siap Salin",
    copyTsx: "Salin TSX",
    copyImport: "Salin impor",
    apiReference: "Referensi API",
    propCol: "Prop",
    typeCol: "Tipe",
    defaultCol: "Bawaan",
    descCol: "Deskripsi",
    a11yNotesHeading: "Catatan Aksesibilitas & Penggunaan",
    bestPractices: "Praktik terbaik",
    previousComponent: "Komponen sebelumnya",
    nextComponent: "Komponen berikutnya",
    footerBuiltWith: "Dibangun dengan",
    footerConsuming: "menggunakan",
    footerFromNpm: "dari npm.",
  },
};

export function getShowcaseMessages(locale: ShowcaseLocale): ShowcaseMessages {
  return SHOWCASE_MESSAGES[locale] ?? SHOWCASE_MESSAGES.en;
}
