import { ImageResponse } from "next/og";
import { SITE_NAME, DEFAULT_TITLE } from "@/lib/seo/metadata";

/**
 * Branded Open Graph / Twitter card image (COMDIGIT-157.1).
 *
 * One generator for every page and content entry: `?title=` sets the headline
 * and the optional `?label=` draws a small kicker (e.g. "Insight", "Case
 * study"). Drawn in DESIGN.md colours — a black "stage" surface, white ink and
 * the red needle accent, with the compass mark. (Satori, which powers
 * ImageResponse, cannot parse our General Sans woff2 and no TTF/OTF is in the
 * repo, so the card uses ImageResponse's built-in face; the brand reads through
 * colour, the mark and layout.) Static pages and `generateMetadata` point
 * `og:image` here via `ogImagePath()`.
 */

// 1200×630 is the standard Open Graph / summary_large_image size.
const WIDTH = 1200;
const HEIGHT = 630;

// DESIGN.md ## Quick reference
const STAGE = "#000000";
const INK = "#F5F5F7";
const INK_2 = "#A1A1A6";
const ACCENT = "#FF0000";

// The compass mark (white version) inlined as a data URI so Satori can draw it.
const MARK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1881.96 1881.96"><circle cx="940.98" cy="940.98" r="940.98" fill="#fff"/><polygon points="577.1 1582.67 827.86 876.83 1054.1 1005.13 577.1 1582.67" fill="#7c7c7c"/><polygon points="1304.86 299.29 827.86 876.83 1054.1 1005.13 1304.86 299.29" fill="#d3d3d3"/></svg>',
  );

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") ?? DEFAULT_TITLE).slice(0, 140);
  const label = searchParams.get("label")?.slice(0, 40) ?? "";

  // Shrink the headline for long titles so it never overflows the card.
  const titleSize = title.length > 72 ? 60 : title.length > 44 ? 72 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: STAGE,
          color: INK,
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MARK} width={64} height={64} alt="" />
          <span style={{ fontSize: 34, letterSpacing: "-0.02em" }}>
            {SITE_NAME}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {label ? (
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 999,
                  background: ACCENT,
                }}
              />
              <span
                style={{
                  fontSize: 28,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: INK_2,
                }}
              >
                {label}
              </span>
            </div>
          ) : null}
          <span
            style={{
              fontSize: titleSize,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
            }}
          >
            {title}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 4, background: ACCENT }} />
          <span style={{ fontSize: 26, color: INK_2 }}>
            compassdigital.space
          </span>
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
    },
  );
}
