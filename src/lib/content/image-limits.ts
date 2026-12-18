import { statSync } from "node:fs";
import path from "node:path";

/**
 * Hero-image limits (docs/admin/DECISIONS.md, 2026-12-18): every hero image must
 * be a JPG, PNG or WebP of at most 500 KB. We *reject* rather than silently
 * resize, so an over-size or wrong-format image fails the build loudly with a
 * clear message instead of being quietly altered. Alt text is required too, but
 * that is enforced in the zod schema (see ./schema.ts).
 *
 * These checks run in the loaders (./reader.ts) at build time, which is the one
 * point every published image passes through. Keystatic's image field has no
 * size cap of its own, so this is the enforcement the editor's help text
 * promises.
 */

/** 500 KB, as a byte count (500 * 1024). */
export const MAX_IMAGE_BYTES = 500 * 1024;

/** Allowed hero-image file extensions (lower-case, with the dot). */
export const ALLOWED_IMAGE_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
] as const;

export type ImageCheck =
  | { ok: true }
  | { ok: false; reason: string };

/**
 * Pure limit check: no file system access, so it is trivially unit-testable.
 * Pass a filename (for the extension) and the file's size in bytes.
 */
export function checkImage(filename: string, byteLength: number): ImageCheck {
  const ext = path.extname(filename).toLowerCase();
  if (!ALLOWED_IMAGE_EXTENSIONS.includes(ext as never)) {
    return {
      ok: false,
      reason: `"${filename}" is a ${ext || "(no extension)"} file; hero images must be JPG, PNG or WebP.`,
    };
  }
  if (byteLength > MAX_IMAGE_BYTES) {
    const kb = Math.round(byteLength / 1024);
    return {
      ok: false,
      reason: `"${filename}" is ${kb} KB; hero images must be at most 500 KB. Compress or resize it, then re-upload.`,
    };
  }
  return { ok: true };
}

/**
 * Map a Keystatic image `src` (a public URL such as
 * "/content/insights/_hero/foo.jpg", from the field's `publicPath`) to its path
 * on disk under `src/`. Returns null when the src is not one we can locate
 * (e.g. an external URL), so the caller can skip it rather than guess.
 */
export function heroSrcToDiskPath(src: string, cwd = process.cwd()): string | null {
  if (!src.startsWith("/content/")) return null;
  return path.join(cwd, "src", src);
}

/**
 * Validate a hero image on disk, throwing with a readable message if it breaks
 * the format or size limit. A missing file is reported too — a published entry
 * that references an image the repo doesn't have should fail the build, not
 * ship a broken picture.
 */
export function assertHeroImageWithinLimits(src: string, cwd = process.cwd()): void {
  const diskPath = heroSrcToDiskPath(src, cwd);
  if (diskPath === null) return; // not a repo-managed image; nothing to check

  let size: number;
  try {
    size = statSync(diskPath).size;
  } catch {
    throw new Error(
      `Hero image "${src}" is referenced but was not found on disk (${diskPath}).`,
    );
  }

  const result = checkImage(diskPath, size);
  if (!result.ok) {
    throw new Error(result.reason);
  }
}
