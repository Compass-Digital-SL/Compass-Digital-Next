import localFont from "next/font/local";

// General Sans (Fontshare, ITF Free Font License) — self-hosted woff2.
// DESIGN.md ## Typography: ship only the weights a page uses — 400 (body)
// and 500 (headings, buttons, labels). 300/700 are reserved for the wordmark
// (supplied as SVG) and are NOT loaded as webfonts. size-adjusted fallback
// (adjustFontFallback) keeps layout shift ~0 (DESIGN.md ## Motion, perf budget).
export const generalSans = localFont({
  src: [
    { path: "./general-sans-400.woff2", weight: "400", style: "normal" },
    { path: "./general-sans-500.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-general-sans",
  preload: true,
  fallback: [
    "ui-sans-serif",
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "Roboto",
    "sans-serif",
  ],
  adjustFontFallback: "Arial",
});
