# HeroLoops Next.js & Tailwind Starter (`5 Free Seamless 10s Video Hero Packs`)

[![Live SaaS Hero Simulator](https://img.shields.io/badge/Live_Simulator-heroloops.dev-f59e0b?style=for-the-badge)](https://heroloops.dev)
[![License: MIT](https://img.shields.io/badge/Code_&_5_Starter_Packs-MIT_/_Commercial_Free-10b981?style=for-the-badge)](./LICENSE)

Drop-in, Core-Web-Vitals-safe **seamless video hero backgrounds** for **Next.js, React, Tailwind CSS, Cursor, and Lovable**—solving the 4 classic landing-page video headaches:

1. **Zero 8-Second Jump Cuts:** Keyframe-locked `~9.5s` loops where frame `N` transitions invisibly into frame `0`.
2. **Lighthouse-Safe Sizes (`~1.1 MB` WebM):** Lanczos-downscaled from Native `3840×2160` (4K) studio masters into compact VP9 `.webm` + faststart `yuv420p` `.mp4` (Safari/iOS compatible).
3. **Zero Black-Frame Flash:** Every pack ships with an exact Frame-0 `poster.webp` (`~80–165 KB`) so initial LCP paints in `<100ms` while `<video>` buffers silently.
4. **Dark & Light SaaS Ready:** Includes clean Stripe/Notion-style Light UI packs alongside Linear/Cursor-style Dark AI, Luxury, and Biotech backdrops.

👉 **[Test Your Own Headline Live in the Interactive SaaS Hero Simulator → `heroloops.dev`](https://heroloops.dev)**

![HeroLoops Gen-2 Studio Showcase](./docs/showcase-grid.png)

---

## Included Free Starter Packs (`./public/loops/`)

All **5 flagship packs** (1 from each HeroLoops commercial collection) are included right in [`./public/loops/`](./public/loops/) for unlimited personal & commercial web use:

| Pack Slug | Collection | Recommended UI Mode | WebM Size | Preview |
| :--- | :--- | :--- | :--- | :--- |
| `titanium-optical-lattice` | **Dark AI & Infra** | `theme="dark"` (`scrim={30}`) | `1.70 MB` | [Live Stage ↗](https://heroloops.dev) |
| `crystalline-alabaster-ribbons` | **Light Fintech** | `theme="light"` (`scrim={16}`) | `1.08 MB` | [Live Stage ↗](https://heroloops.dev) |
| `travertine-morning-canopy` | **Architectural Minimal** | `theme="light"` (`scrim={16}`) | `3.83 MB` | [Live Stage ↗](https://heroloops.dev) |
| `auric-velvet-caustics` | **Editorial & Luxury** | `theme="dark"` (`scrim={28}`) | `2.14 MB` | [Live Stage ↗](https://heroloops.dev) |
| `emerald-bio-crystalline` | **Biotech & Robotics** | `theme="dark"` (`scrim={30}`) | `1.71 MB` | [Live Stage ↗](https://heroloops.dev) |

> Need more options? Browse and test **all 50 Native 4K-mastered studio packs** across Dark AI, Light Fintech, Architectural Minimal, Editorial Luxury, and Biotech at **[heroloops.dev](https://heroloops.dev)**.

---

## 60-Second Quickstart (Next.js / React + Tailwind CSS)

1. Copy [`public/loops/`](./public/loops/) into your Next.js `public/loops/` directory, and copy [`components/HeroVideoSection.tsx`](./components/HeroVideoSection.tsx) into your project.
2. Preload your chosen pack's Frame-0 poster in `<head>` for instant LCP:
   ```tsx
   <link
     rel="preload"
     as="image"
     href="/loops/titanium-optical-lattice/poster.webp"
     fetchPriority="high"
   />
   ```
3. Render `<HeroVideoSection />` in Dark Mode or Light Mode:

```tsx
import { HeroVideoSection } from "@/components/HeroVideoSection";

export default function HomePage() {
  return (
    <HeroVideoSection
      pack="titanium-optical-lattice"
      theme="dark"
      layout="centered"
      scrim={30}
      badge="Now in Public Beta"
      headline="Deterministic Sandboxes for Frontier Agents"
      subheadline="Hardware-isolated microVMs, sub-10ms snapshot forks, and verifiable execution traces at global scale."
      primaryCtaText="Start Building Free"
      primaryCtaHref="/signup"
      secondaryCtaText="Read Documentation →"
      secondaryCtaHref="/docs"
    />
  );
}
```

### Light Mode Example (Stripe / Mercury Aesthetic)

```tsx
<HeroVideoSection
  pack="crystalline-alabaster-ribbons"
  theme="light"
  layout="split"
  scrim={16}
  headline="Programmable Global Treasury in Real Time"
  subheadline="Automate multi-currency sweeps, instant cross-border settlement, and continuous audit-ready reconciliation."
/>
```

---

## Cursor / Lovable / Bolt Vibe-Coding Prompt

```text
Create a flagship dark-mode SaaS landing page hero in Next.js + Tailwind CSS. Use a full-bleed seamless background <video autoPlay loop muted playsInline poster="/loops/titanium-optical-lattice/poster.webp"> with <source src="/loops/titanium-optical-lattice/loop.webm" type="video/webm" /> listed before <source src="/loops/titanium-optical-lattice/loop.mp4" type="video/mp4" />, a 30% zinc-950 contrast scrim, motion-reduce static poster fallback, frosted-glass navbar, bold tight-tracked headline, and dual CTAs.
```

---

## Encode Your Own Clips (`./scripts/encode-seamless-loop.sh`)

Have your own `4K` or `1080p` clip? Run [`scripts/encode-seamless-loop.sh`](./scripts/encode-seamless-loop.sh) to produce a Safari-safe `yuv420p` `.mp4`, VP9 `.webm`, and matched Frame-0 `poster.webp`:

```bash
chmod +x scripts/encode-seamless-loop.sh
./scripts/encode-seamless-loop.sh ./my-raw-4k.mp4 ./public/loops/custom-hero
```

---

## License

Code (`components/`, `scripts/`) and the 5 included starter loop bundles (`public/loops/*`) are released under the [MIT License](./LICENSE) for personal and commercial websites (redistribution/resale as a competing stock footage pack excluded).

Explore the interactive live simulator and all **50 Native 4K-mastered packs** at **[https://heroloops.dev](https://heroloops.dev)**.
