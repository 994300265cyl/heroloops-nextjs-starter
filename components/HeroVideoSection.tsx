import React from "react";

export type FreeHeroPack =
  | "titanium-optical-lattice"
  | "crystalline-alabaster-ribbons"
  | "travertine-morning-canopy"
  | "auric-velvet-caustics"
  | "emerald-bio-crystalline";

export interface HeroVideoSectionProps {
  /** One of the 5 included free packs (or any pack slug from HeroLoops Pro) */
  pack?: FreeHeroPack | (string & {});
  /** Base URL path where loop bundles live (default: "/loops") */
  basePath?: string;
  /** UI color mode ("dark" uses dark scrim + light text; "light" uses white scrim + slate-900 text) */
  theme?: "dark" | "light";
  /** Hero layout geometry */
  layout?: "centered" | "split";
  /** Contrast scrim percentage from 0 to 72 (default: 28 for dark, 16 for light) */
  scrim?: number;
  badge?: string;
  headline: string;
  subheadline: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

/**
 * Zero-flash, Core-Web-Vitals-safe SaaS Hero Video Section.
 * - Paints frame-0 `poster.webp` immediately (<100ms LCP, zero black flash)
 * - Serves sub-1.5MB VP9 `.webm` first with faststart H.264 `.mp4` fallback for Safari/iOS
 * - Respects `motion-reduce:` for accessibility
 */
export function HeroVideoSection({
  pack = "titanium-optical-lattice",
  basePath = "/loops",
  theme = "dark",
  layout = "centered",
  scrim,
  badge,
  headline,
  subheadline,
  primaryCtaText = "Get Started",
  primaryCtaHref = "#",
  secondaryCtaText = "Documentation →",
  secondaryCtaHref = "#",
}: HeroVideoSectionProps) {
  const isLight = theme === "light";
  const effectiveScrim = scrim ?? (isLight ? 16 : 30);
  const alpha = Math.max(0, Math.min(72, effectiveScrim)) / 100;
  const posterUrl = `${basePath}/${pack}/poster.webp`;
  const webmUrl = `${basePath}/${pack}/loop.webm`;
  const mp4Url = `${basePath}/${pack}/loop.mp4`;

  return (
    <section
      className={`relative flex min-h-[88vh] w-full items-center overflow-hidden ${
        layout === "split" ? "justify-start text-left" : "justify-center text-center"
      } ${isLight ? "bg-white text-zinc-900" : "bg-zinc-950 text-white"}`}
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={posterUrl}
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      >
        <source src={webmUrl} type="video/webm" />
        <source src={mp4Url} type="video/mp4" />
      </video>

      {/* Static Frame-0 fallback when user enables prefers-reduced-motion */}
      <img
        src={posterUrl}
        alt=""
        aria-hidden="true"
        className=" hidden h-full w-full object-cover motion-reduce:absolute motion-reduce:inset-0 motion-reduce:block"
      />

      {/* Tunable WCAG contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: isLight
            ? `rgba(255, 255, 255, ${alpha.toFixed(2)})`
            : `rgba(6, 6, 8, ${alpha.toFixed(2)})`,
        }}
      />

      <div
        className={`relative z-10 my-auto w-full max-w-6xl px-6 py-20 sm:px-10 ${
          layout === "split" ? "mx-auto" : "mx-auto flex flex-col items-center"
        }`}
      >
        <div className={layout === "split" ? "max-w-2xl" : "max-w-3xl"}>
          {badge && (
            <span
              className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium backdrop-blur-md ${
                isLight
                  ? "border-zinc-900/15 bg-white/75 text-zinc-800"
                  : "border-white/20 bg-white/10 text-white"
              }`}
            >
              {badge}
            </span>
          )}

          <h1 className="text-4xl font-bold tracking-[-0.03em] sm:text-6xl sm:leading-[1.06]">
            {headline}
          </h1>

          <p className="mt-5 text-base leading-relaxed opacity-80 sm:text-lg">
            {subheadline}
          </p>

          <div
            className={`mt-8 flex flex-wrap items-center gap-3 ${
              layout === "split" ? "justify-start" : "justify-center"
            }`}
          >
            <a
              href={primaryCtaHref}
              className={`rounded-xl px-6 py-3 text-sm font-semibold shadow-lg transition hover:opacity-90 ${
                isLight ? "bg-zinc-900 text-white" : "bg-white text-zinc-950"
              }`}
            >
              {primaryCtaText}
            </a>
            {secondaryCtaText && (
              <a
                href={secondaryCtaHref}
                className={`rounded-xl border px-6 py-3 text-sm font-medium backdrop-blur-md transition ${
                  isLight
                    ? "border-zinc-900/20 bg-white/65 text-zinc-900 hover:bg-white/90"
                    : "border-white/25 bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {secondaryCtaText}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
