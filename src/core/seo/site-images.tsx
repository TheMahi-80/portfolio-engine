/**
 * Brand images generated at build time from config, for sites that don't
 * supply their own: favicon (SVG), Apple touch icon (PNG) and the
 * link-preview card shown on Facebook/WhatsApp (PNG, 1200×630).
 *
 * The PNG renderer (next/og) only ships a Latin font and can't shape Bangla
 * conjuncts, so these images use Latin text only and skip anything else.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { initials } from "@/core/lib/initials";
import { t } from "@/core/i18n/t";
import type { ResolvedConfig } from "@/core/lib/schema";
import { themeVariables } from "@/core/theme/build-theme";

/** The text if it only uses Latin letters, digits and punctuation; otherwise undefined. */
export function latinOnly(text: string | undefined): string | undefined {
  return text && /^[\u0000-ɏ -⁯]+$/.test(text) ? text : undefined;
}

function brand(config: ResolvedConfig) {
  const v = themeVariables(config.theme);
  const get = (k: string) => v[k] ?? "#000000";
  return {
    primary: get("--color-primary"),
    onPrimary: get("--color-on-primary"),
    deep: get("--color-primary-900"),
    mid: get("--color-primary-700"),
    soft: get("--color-primary-200"),
    accent: get("--color-accent-300"),
    monogram: initials(latinOnly(t(config.doctor.name, "en")) ?? ""),
  };
}

/** A medical cross, used when the name has no Latin letters for a monogram. */
const CROSS_PATH = "M26 12h12v14h14v12H38v14H26V38H12V26h14z";

export function faviconSvg(config: ResolvedConfig): string {
  const b = brand(config);
  const mark = b.monogram
    ? `<text x="32" y="33" text-anchor="middle" dominant-baseline="central" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif" font-weight="700" font-size="${b.monogram.length > 1 ? 28 : 36}" fill="${b.onPrimary}">${b.monogram}</text>`
    : `<path d="${CROSS_PATH}" fill="${b.onPrimary}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${b.primary}"/>${mark}</svg>`;
}

function Cross({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <path d={CROSS_PATH} fill={color} />
    </svg>
  );
}

export function appleIcon(config: ResolvedConfig): ImageResponse {
  const b = brand(config);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: b.primary,
          color: b.onPrimary,
          fontSize: 84,
          letterSpacing: -2,
        }}
      >
        {b.monogram || <Cross size={110} color={b.onPrimary} />}
      </div>
    ),
    { width: 180, height: 180 },
  );
}

const DATA_TYPES: Record<string, string> = { jpg: "jpeg", jpeg: "jpeg", png: "png", svg: "svg+xml" };

/** The doctor photo as a data URL, if it's a local JPG/PNG/SVG (the formats the renderer reads). */
async function photoDataUrl(src: string | undefined): Promise<string | undefined> {
  const type = DATA_TYPES[src?.match(/^\/assets\/.+\.(jpe?g|png|svg)$/i)?.[1]?.toLowerCase() ?? ""];
  if (!src || !type) return undefined;
  try {
    const bytes = await readFile(path.join(process.cwd(), "public", src));
    return `data:image/${type};base64,${bytes.toString("base64")}`;
  } catch {
    return undefined;
  }
}

export async function ogImage(config: ResolvedConfig): Promise<ImageResponse> {
  const b = brand(config);
  const { doctor, site } = config;
  const name = latinOnly(t(doctor.name, "en"));
  const title = latinOnly(t(doctor.title, "en"));
  const degrees = latinOnly(doctor.degrees);
  const host = new URL(site.url).host;
  const photo = await photoDataUrl(doctor.photo);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: `linear-gradient(135deg, ${b.deep} 0%, ${b.mid} 100%)`,
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: photo ? 640 : 760 }}>
          <div style={{ display: "flex", width: 64, height: 6, borderRadius: 3, background: b.accent }} />
          {title && (
            <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: b.soft, textTransform: "uppercase", letterSpacing: 2 }}>
              {title}
            </div>
          )}
          {name && <div style={{ display: "flex", marginTop: 16, fontSize: 76, lineHeight: 1.05, letterSpacing: -1 }}>{name}</div>}
          {degrees && <div style={{ display: "flex", marginTop: 24, fontSize: 34, color: b.soft }}>{degrees}</div>}
          <div style={{ display: "flex", marginTop: 56, fontSize: 26, opacity: 0.85 }}>{host}</div>
        </div>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- rendered to PNG by next/og, not a page image
          <img
            src={photo}
            alt=""
            width={380}
            height={460}
            style={{ objectFit: "cover", borderRadius: 32, border: `6px solid ${b.soft}` }}
          />
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 300,
              height: 300,
              borderRadius: 150,
              background: "rgba(255,255,255,0.12)",
              border: "4px solid rgba(255,255,255,0.35)",
              fontSize: 120,
            }}
          >
            {b.monogram || <Cross size={150} color="#ffffff" />}
          </div>
        )}
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
