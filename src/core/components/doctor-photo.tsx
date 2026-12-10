import { Stethoscope } from "lucide-react";
import { Img } from "@/core/components/img";
import { cn } from "@/core/lib/cn";
import { initials } from "@/core/lib/initials";

/**
 * The doctor's photo, or a branded monogram when the config has no photo,
 * so every layout still looks finished.
 */
export function DoctorPhoto({
  src,
  alt,
  monogramFrom,
  className,
  sizes,
  priority,
}: {
  src?: string;
  alt: string;
  /** English name, used for the monogram fallback. */
  monogramFrom: string;
  className?: string;
  /** Display width for srcset, e.g. "160px". */
  sizes?: string;
  priority?: boolean;
}) {
  if (src) return <Img src={src} alt={alt} sizes={sizes} priority={priority} className={cn("object-cover", className)} />;
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "@container relative flex items-center justify-center overflow-hidden bg-linear-to-br from-primary-100 via-primary-50 to-accent-100",
        className,
      )}
    >
      <Stethoscope aria-hidden="true" strokeWidth={1} className="absolute -right-[8%] -bottom-[8%] size-3/5 text-primary-200" />
      <span aria-hidden="true" className="relative font-heading text-[clamp(1.5rem,30cqw,8rem)] leading-none tracking-tight font-semibold text-primary-ink">
        {initials(monogramFrom)}
      </span>
    </div>
  );
}
