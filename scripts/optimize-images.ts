/**
 * Shrinks the photos copied to public/assets so pages load fast on phones:
 * resizes anything wider than MAX_WIDTH, re-compresses JPG/PNG/WebP, applies
 * the camera rotation and strips metadata (including GPS location).
 * File names and formats stay the same, so config paths keep working.
 * Also writes smaller copies (photo-640w.jpg, photo-1080w.jpg) for srcset
 * and returns each image's size, which sync saves for the <Img> component.
 * client/assets (the originals) is never modified. Results are cached by
 * content hash in node_modules/.cache, so repeat runs are instant.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
// Type only: sharp itself is loaded lazily so a missing install skips optimizing instead of failing.
import type sharpModule from "sharp";

const MAX_WIDTH = 1920;
/** Smaller copies written next to each photo, for phones (srcset). */
const VARIANT_WIDTHS = [640, 1080] as const;
/** Warn when an image is still bigger than this after optimizing. */
const WARN_BYTES = 500 * 1024;
const VERSION = "1"; // bump when the settings below change, to invalidate the cache

type Sharp = typeof sharpModule;

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );
}

const kb = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`);

async function optimize(sharp: Sharp, input: Buffer, ext: string, width = MAX_WIDTH): Promise<Buffer> {
  const image = sharp(input, { failOn: "none" }).rotate().resize({ width, withoutEnlargement: true });
  if (ext === ".png") return image.png({ compressionLevel: 9, effort: 10 }).toBuffer();
  if (ext === ".webp") return image.webp({ quality: 80, effort: 6 }).toBuffer();
  return image.jpeg({ quality: 80, mozjpeg: true, progressive: true }).toBuffer();
}

export interface ImageInfo {
  width: number;
  height: number;
  /** Smaller copies for srcset, e.g. [640, 1080]. */
  variants: number[];
}

/** "/assets/a/b.jpg" + 640 → "/assets/a/b-640w.jpg" (same rule as src/core/components/img.tsx). */
export function variantPath(file: string, width: number): string {
  const ext = path.extname(file);
  return `${file.slice(0, -ext.length)}-${width}w${ext}`;
}

async function cachedOutput(cacheFile: string, make: () => Promise<Buffer>): Promise<Buffer> {
  if (existsSync(cacheFile)) return readFileSync(cacheFile);
  const output = await make();
  writeFileSync(cacheFile, output);
  return output;
}

export async function optimizeImages(
  publicAssets: string,
  cacheDir: string,
): Promise<{ summary: string; images: Record<string, ImageInfo> }> {
  const images: Record<string, ImageInfo> = {};
  const files = existsSync(publicAssets) ? walk(publicAssets).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)) : [];
  if (!files.length) return { summary: "no JPG/PNG/WebP photos to optimize", images };

  let sharp: Sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    return { summary: "\x1b[33mimage optimizing skipped (sharp not installed)\x1b[0m", images };
  }

  mkdirSync(cacheDir, { recursive: true });
  let before = 0;
  let after = 0;
  const large: string[] = [];
  for (const file of files) {
    const input = readFileSync(file);
    const ext = path.extname(file).toLowerCase();
    const key = createHash("sha1").update(VERSION).update(input).digest("hex");
    const output = await cachedOutput(path.join(cacheDir, key + ext), async () => {
      try {
        const optimized = await optimize(sharp, input, ext);
        // Always use the stripped copy if the original carries camera/GPS metadata.
        const { exif } = await sharp(input).metadata();
        return optimized.length < input.length || exif ? optimized : input;
      } catch {
        return input; // Unreadable image: serve the original rather than failing the build.
      }
    });
    writeFileSync(file, output);
    before += input.length;
    after += output.length;
    if (output.length > WARN_BYTES) large.push(`${path.relative(publicAssets, file)} (${kb(output.length)})`);

    const meta = await sharp(output).metadata().catch(() => undefined);
    if (!meta?.width || !meta.height) continue;
    const variants = VARIANT_WIDTHS.filter((w) => w < meta.width! * 0.85);
    for (const w of variants) {
      const variant = await cachedOutput(path.join(cacheDir, `${key}-${w}w${ext}`), () =>
        optimize(sharp, output, ext, w),
      );
      writeFileSync(variantPath(file, w), variant);
    }
    const src = "/assets/" + path.relative(publicAssets, file).split(path.sep).join("/");
    images[src] = { width: meta.width, height: meta.height, variants };
  }

  for (const name of large) {
    console.warn(`\x1b[33m⚠\x1b[0m Large image: assets/${name}. Crop it or use a smaller photo so the page stays fast.`);
  }
  return { summary: `images ${kb(before)} → ${kb(after)}`, images };
}
