import Image from "next/image";
import type { AfterSpec, BeforeSpec, SiteContent } from "@/data/projects";
import { cn } from "@/lib/cn";

/**
 * A website, rendered small.
 *
 * These are live interfaces built from data — not screenshots, not images,
 * not mockups pasted in from somewhere else. Two consequences worth the
 * trouble:
 *
 *  1. Nothing to download but one small photograph per redesign.
 *  2. Every "before" is ours. We are not photographing a real business's
 *     website in order to call it bad.
 *
 * Everything is sized in `cqw`, so one component renders correctly at 280px
 * in a card and at 900px in the hero without a second breakpoint.
 *
 * SIX DESIGNS, NOT TWO TEMPLATES
 * Three redesigns, each with its own palette, typeface and layout (driven by
 * `art` in data/projects.ts), and three failures, each bad in its own way.
 * A studio that shows the same layout three times has shown one idea.
 */

type MiniSiteProps = { className?: string } & (
  | { variant: "before"; spec: BeforeSpec }
  | { variant: "after"; spec: AfterSpec }
);

export function MiniSite(props: MiniSiteProps) {
  return (
    <div className={cn("@container h-full w-full overflow-hidden", props.className)}>
      {props.variant === "before" ? (
        <BeforeSite spec={props.spec} />
      ) : (
        <AfterSite spec={props.spec} />
      )}
    </div>
  );
}

/* ==========================================================================
   BEFORE — three ways a small-business site goes wrong.

   Colours here are intentionally OFF-brand. They are content — a depiction
   of a bad website — not part of the Make It Click palette, so they stay
   scoped to this file and are never promoted to tokens.
   ========================================================================== */

function BeforeSite({ spec }: { spec: BeforeSpec }) {
  switch (spec.flavor) {
    case "gradient":
      return <BeforeGradient spec={spec} />;
    case "promo":
      return <BeforePromo spec={spec} />;
    case "corporate":
      return <BeforeCorporate spec={spec} />;
    case "builder":
      return <BeforeBuilder spec={spec} />;
  }
}

/** The 2009 template: gradient bar, six nav items, justified wall of text. */
function BeforeGradient({ spec }: { spec: SiteContent }) {
  return (
    <div className="flex h-full w-full flex-col bg-white text-[#333] [font-family:Arial,Helvetica,sans-serif]">
      <div className="shrink-0 bg-[linear-gradient(180deg,#2e7ea8,#1f4f6b)] px-[3cqw] pt-[2cqw] pb-[1.6cqw]">
        <p className="text-[3.4cqw] font-bold text-white [font-family:Georgia,'Times_New_Roman',serif] [text-shadow:0_1px_1px_rgba(0,0,0,.4)]">
          {spec.brand}
        </p>
        <p className="mt-[0.4cqw] text-[1.5cqw] text-white/70">
          Calidad y servicio desde siempre
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap gap-x-[2.2cqw] gap-y-[0.5cqw] border-b border-[#ccc] bg-[#eee] px-[3cqw] py-[1.1cqw]">
        {spec.nav.map((item, index) => (
          <span
            key={item}
            className={cn(
              "text-[1.7cqw] whitespace-nowrap",
              index === 0 ? "font-bold text-[#b8121b]" : "text-[#0a3fa8] underline",
            )}
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex flex-1 flex-col justify-center px-[6cqw] pt-[3.2cqw] pb-[2.4cqw] text-center">
        <p className="text-[3.1cqw] leading-tight font-bold text-[#1f4f6b] [font-family:Georgia,'Times_New_Roman',serif]">
          {spec.headline}
        </p>
        <p className="mx-auto mt-[1.6cqw] max-w-[78cqw] text-[1.65cqw] leading-[1.45] text-justify">
          {spec.sub}
        </p>
        <span className="mt-[2.2cqw] self-center rounded-[3px] border border-[#999] bg-[linear-gradient(180deg,#fff,#ddd)] px-[3cqw] py-[1.1cqw] text-[1.6cqw] font-bold">
          {spec.cta}
        </span>
      </div>

      <div className="flex shrink-0 gap-[2cqw] px-[4cqw] pb-[3cqw]">
        {spec.items.map((item) => (
          <div
            key={item.title}
            className="flex-1 rounded-[2px] border border-[#ddd] bg-[#fbfbfb] p-[1.8cqw] shadow-[2px_3px_6px_rgba(0,0,0,0.18)]"
          >
            <p className="text-[1.75cqw] font-bold text-[#1f4f6b]">{item.title}</p>
            <FakeLines className="mt-[1cqw]" color="#e2e2e2" />
            <p className="mt-[1.2cqw] text-[1.45cqw] text-[#0a3fa8] underline">
              {item.meta}
            </p>
          </div>
        ))}
      </div>

      <div className="shrink-0 border-t border-[#ccc] bg-[#f4f4f4] px-[3cqw] py-[1.4cqw] text-center text-[1.35cqw] text-[#777]">
        {spec.footnote}
      </div>
    </div>
  );
}

/** The loud one: four saturated colours, a promo ribbon, everything shouting. */
function BeforePromo({ spec }: { spec: SiteContent }) {
  return (
    <div className="flex h-full w-full flex-col bg-white text-[#333] [font-family:Verdana,Geneva,sans-serif]">
      <div className="shrink-0 bg-[#e4002b] px-[3cqw] py-[0.9cqw] text-center text-[1.5cqw] font-bold tracking-wide text-[#ffe600]">
        ¡¡OFERTA DEL MES!! 20% DE DESCUENTO — ¡LLÁMENOS HOY MISMO!
      </div>

      <div className="flex shrink-0 items-center justify-between bg-[#00aeef] px-[3cqw] py-[1.8cqw]">
        <p className="text-[3.2cqw] font-bold text-white [text-shadow:0_2px_0_rgba(0,0,0,.25)]">
          {spec.brand}
        </p>
        <span className="rounded-[14px] bg-[#ffe600] px-[2.4cqw] py-[1cqw] text-[1.5cqw] font-bold text-[#e4002b]">
          ☎ 01 555 4433
        </span>
      </div>

      <div className="flex shrink-0 flex-wrap justify-center gap-x-[2.4cqw] gap-y-[0.5cqw] bg-[#ffe600] px-[3cqw] py-[1.1cqw]">
        {spec.nav.map((item) => (
          <span
            key={item}
            className="text-[1.65cqw] font-bold whitespace-nowrap text-[#0047ab] underline"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex flex-1 flex-col justify-center px-[5cqw] py-[2.6cqw] text-center">
        <p className="text-[3.4cqw] leading-tight font-bold text-[#e4002b]">
          {spec.headline}
        </p>
        <p className="mx-auto mt-[1.4cqw] max-w-[80cqw] text-[1.6cqw] leading-[1.45] text-justify">
          {spec.sub}
        </p>
        <span className="mt-[2cqw] self-center rounded-[20px] border-[0.4cqw] border-[#188f3c] bg-[linear-gradient(180deg,#3ed46a,#18a044)] px-[3.4cqw] py-[1.2cqw] text-[1.7cqw] font-bold text-white [text-shadow:0_1px_1px_rgba(0,0,0,.35)]">
          {spec.cta}
        </span>
      </div>

      <div className="flex shrink-0 gap-[2cqw] px-[4cqw] pb-[2.6cqw]">
        {spec.items.map((item) => (
          <div
            key={item.title}
            className="flex-1 rounded-[10px] border-[0.3cqw] border-[#00aeef] bg-[#eaf9ff] p-[1.6cqw] text-center"
          >
            <p className="text-[1.75cqw] font-bold text-[#0047ab]">{item.title}</p>
            <FakeLines className="mt-[1cqw]" color="#bfe7f7" />
            <p className="mt-[1.1cqw] text-[1.45cqw] font-bold text-[#e4002b] underline">
              {item.meta}
            </p>
          </div>
        ))}
      </div>

      <div className="shrink-0 bg-[#ffe600] px-[3cqw] py-[1.3cqw] text-center text-[1.35cqw] font-bold text-[#e4002b]">
        {spec.footnote}
      </div>
    </div>
  );
}

/** The invisible one: grey, dense, indistinguishable from the competition. */
function BeforeCorporate({ spec }: { spec: SiteContent }) {
  return (
    <div className="flex h-full w-full flex-col bg-white text-[#3f3f3f] [font-family:Arial,Helvetica,sans-serif]">
      <div className="flex shrink-0 items-center justify-between bg-[#2b3a4a] px-[3cqw] py-[1.3cqw]">
        <p className="text-[2.1cqw] font-bold tracking-[0.02em] text-white">
          {spec.brand}
        </p>
        <div className="flex gap-[1.8cqw]">
          {spec.nav.map((item) => (
            <span key={item} className="text-[1.3cqw] whitespace-nowrap text-[#c3cdd8]">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* The obligatory stock banner nobody chose. */}
      <div className="relative flex h-[26cqw] shrink-0 items-center justify-center bg-[linear-gradient(135deg,#9aa6b2,#7a8794)]">
        <div className="flex flex-col items-center opacity-60" aria-hidden="true">
          <span className="h-[3cqw] w-[3cqw] rounded-full bg-white/70" />
          <span className="mt-[-0.8cqw] block h-0 w-0 border-r-[4cqw] border-b-[3.4cqw] border-l-[4cqw] border-r-transparent border-b-white/70 border-l-transparent" />
        </div>
        <p className="absolute bottom-[2cqw] left-[3cqw] text-[2.4cqw] font-bold text-white [text-shadow:0_1px_3px_rgba(0,0,0,.5)]">
          {spec.headline}
        </p>
      </div>

      <div className="flex flex-1 gap-[3cqw] px-[3cqw] py-[2.4cqw]">
        <p className="flex-[2] text-[1.45cqw] leading-[1.5] text-justify">
          {spec.sub} Contamos con amplia experiencia en el sector y un compromiso
          permanente con la mejora continua de nuestros procesos internos.
        </p>
        <div className="flex-1">
          {spec.items.map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between border-b border-[#ddd] py-[0.9cqw]"
            >
              <span className="text-[1.4cqw] text-[#2b3a4a]">{item.title}</span>
              <span className="text-[1.4cqw] text-[#8a97a4]">{item.meta}</span>
            </div>
          ))}
          <span className="mt-[1.4cqw] inline-block border border-[#2b3a4a] px-[2cqw] py-[0.8cqw] text-[1.35cqw] text-[#2b3a4a]">
            {spec.cta}
          </span>
        </div>
      </div>

      <div className="shrink-0 bg-[#eceff2] px-[3cqw] py-[1.2cqw] text-center text-[1.3cqw] text-[#8a97a4]">
        {spec.footnote}
      </div>
    </div>
  );
}

/** The template one: a drag-and-drop build. Tidy, rounded, and anonymous. */
function BeforeBuilder({ spec }: { spec: SiteContent }) {
  return (
    <div className="flex h-full w-full flex-col bg-white text-[#5a6069] [font-family:Helvetica,Arial,sans-serif]">
      <div className="flex shrink-0 items-center justify-between border-b border-[#ececec] px-[4cqw] py-[1.8cqw]">
        <span className="flex items-center gap-[1.2cqw]">
          <span className="block h-[2.4cqw] w-[2.4cqw] rounded-full bg-[#4fb3a5]" />
          <span className="text-[1.9cqw] font-bold text-[#3c4450]">{spec.brand}</span>
        </span>
        <div className="flex gap-[2.2cqw]">
          {spec.nav.map((item) => (
            <span key={item} className="text-[1.4cqw] whitespace-nowrap">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* The stock hero every builder ships with. */}
      <div className="relative flex flex-1 items-center justify-center bg-[linear-gradient(135deg,#8fa9b8,#5f7f92)] px-[8cqw] text-center">
        <div className="absolute inset-0 flex items-center justify-center opacity-25" aria-hidden="true">
          <span className="block h-[8cqw] w-[8cqw] rounded-full border-[0.6cqw] border-white" />
        </div>
        <div className="relative">
          <p className="text-[3.6cqw] font-bold text-white [text-shadow:0_2px_6px_rgba(0,0,0,.35)]">
            {spec.headline}
          </p>
          <p className="mx-auto mt-[1.2cqw] max-w-[62cqw] text-[1.6cqw] leading-[1.45] text-white/90">
            {spec.sub}
          </p>
          <span className="mt-[2.2cqw] inline-block rounded-[22px] bg-[#4fb3a5] px-[4cqw] py-[1.4cqw] text-[1.6cqw] font-bold text-white">
            {spec.cta}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 gap-[3cqw] px-[5cqw] py-[2.6cqw]">
        {spec.items.map((item) => (
          <div key={item.title} className="flex-1 text-center">
            <span
              aria-hidden="true"
              className="mx-auto block h-[4cqw] w-[4cqw] rounded-full border-[0.35cqw] border-[#4fb3a5]"
            />
            <p className="mt-[1.1cqw] text-[1.7cqw] font-bold text-[#3c4450]">
              {item.title}
            </p>
            <FakeLines className="mt-[1cqw]" color="#ececec" />
          </div>
        ))}
      </div>

      <div className="shrink-0 border-t border-[#ececec] px-[4cqw] py-[1.3cqw] text-center text-[1.3cqw] text-[#9aa1aa]">
        {spec.footnote}
      </div>
    </div>
  );
}

function FakeLines({ className, color }: { className?: string; color: string }) {
  return (
    <div className={cn("space-y-[0.5cqw]", className)} aria-hidden="true">
      {[100, 85, 92].map((width, index) => (
        <span
          key={index}
          className="block h-[0.55cqw]"
          style={{ width: `${width}%`, backgroundColor: color }}
        />
      ))}
    </div>
  );
}

/* ==========================================================================
   AFTER — four redesigns, each a real website of its sector, done properly.

   Context first: a gym's site looks like a gym's site, a restaurant's like a
   restaurant's. Each one keeps what its customers expect to find — the usual
   menu, WhatsApp, the one action that makes money, reviews, prices — and
   gets it right. What changes between them is the photograph, the palette,
   the type and the order of things, never the fact that it is their website.

   Every colour comes from `art.palette` in data. Nothing here is the Make It
   Click palette: the studio's job is to find the client's voice.
   ========================================================================== */

function AfterSite({ spec }: { spec: AfterSpec }) {
  const { palette, radius, display, layout } = spec.art;

  const style = {
    "--s-bg": palette.bg,
    "--s-surface": palette.surface,
    "--s-fg": palette.fg,
    "--s-muted": palette.muted,
    "--s-line": palette.line,
    "--s-accent": palette.accent,
    "--s-accent-fg": palette.accentFg,
    "--s-accent-alt": palette.accentAlt ?? palette.accent,
    "--s-on-surface": palette.onSurface ?? palette.fg,
    "--s-surface-line": `color-mix(in srgb, ${palette.onSurface ?? palette.fg} 18%, transparent)`,
    "--s-radius": radius,
    "--s-display":
      display === "serif"
        ? "var(--font-instrument-serif), Georgia, serif"
        : "var(--font-space-grotesk), sans-serif",
  } as React.CSSProperties;

  return (
    <div
      style={style}
      className="h-full w-full bg-[var(--s-bg)] text-[var(--s-fg)] [font-family:var(--font-inter),sans-serif]"
    >
      {layout === "menu" ? (
        <AfterMenu spec={spec} />
      ) : layout === "poster" ? (
        <AfterPoster spec={spec} />
      ) : layout === "clinic" ? (
        <AfterClinic spec={spec} />
      ) : (
        <AfterLedger spec={spec} />
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Shared parts. Every small-business site has these three; each layout styles
   them through the palette and a few classes, so they never look alike.
   -------------------------------------------------------------------------- */

/** Splits `headline` around `highlight`, so the highlighted words can take the accent. */
function splitHeadline(spec: AfterSpec): [string, string] {
  const { headline, highlight } = spec;
  if (!highlight || !headline.includes(highlight)) return [headline, ""];
  return [headline.slice(0, headline.indexOf(highlight)), highlight];
}

/** Logo, the sector's usual menu, WhatsApp, and the one button. */
function SiteHeader({
  spec,
  logo,
  className,
}: {
  spec: AfterSpec;
  logo: React.ReactNode;
  className?: string;
}) {
  const links = spec.nav.slice(0, -1);
  const action = spec.nav[spec.nav.length - 1];

  return (
    <div className={cn("flex shrink-0 items-center justify-between px-[4cqw] py-[1.8cqw]", className)}>
      {logo}
      <div className="flex items-center gap-[2cqw]">
        {links.map((link) => (
          <span key={link} className="text-[1.4cqw] whitespace-nowrap text-[var(--s-muted)]">
            {link}
          </span>
        ))}
        <span className="flex items-center gap-[0.6cqw] rounded-full border border-[var(--s-line)] px-[1.5cqw] py-[0.65cqw] text-[1.35cqw] whitespace-nowrap">
          <span aria-hidden="true" className="block h-[0.9cqw] w-[0.9cqw] rounded-full bg-[#25d366]" />
          WhatsApp
        </span>
        <span
          className="bg-[var(--s-accent)] px-[2cqw] py-[0.9cqw] text-[1.4cqw] font-semibold whitespace-nowrap text-[var(--s-accent-fg)]"
          style={{ borderRadius: "var(--s-radius)" }}
        >
          {action}
        </span>
      </div>
    </div>
  );
}

/** Kicker, headline, sub, the two buttons and the trust line. */
function HeroCopy({
  spec,
  headlineClassName,
  subClassName,
  className,
}: {
  spec: AfterSpec;
  headlineClassName: string;
  subClassName?: string;
  className?: string;
}) {
  const [lead, accent] = splitHeadline(spec);

  return (
    <div className={className}>
      <p className="text-[1.3cqw] font-semibold tracking-[0.16em] text-[var(--s-accent)] uppercase">
        {spec.kicker}
      </p>
      <p className={cn("mt-[1.3cqw] [font-family:var(--s-display)]", headlineClassName)}>
        {lead}
        {accent ? <span className="text-[var(--s-accent)]">{accent}</span> : null}
      </p>
      <p className={cn("mt-[1.6cqw] text-[1.65cqw] leading-[1.45] text-[var(--s-muted)]", subClassName)}>
        {spec.sub}
      </p>
      <div className="mt-[2.2cqw] flex flex-wrap items-center gap-[1.4cqw]">
        <span
          className="bg-[var(--s-accent)] px-[2.4cqw] py-[1.3cqw] text-[1.5cqw] font-semibold text-[var(--s-accent-fg)]"
          style={{ borderRadius: "var(--s-radius)" }}
        >
          {spec.cta} →
        </span>
        <span
          className="border border-current px-[2.4cqw] py-[1.3cqw] text-[1.5cqw] font-medium opacity-80"
          style={{ borderRadius: "var(--s-radius)" }}
        >
          {spec.secondaryCta}
        </span>
      </div>
      <p className="mt-[1.8cqw] text-[1.3cqw] opacity-75">{spec.footnote}</p>
    </div>
  );
}

/**
 * The photograph has to be there before the click that reveals it. So: fetched
 * with the page rather than on approach, served as a ready-made static file
 * (no on-demand optimiser, cached for good), with an inline blur underneath
 * for the first moment on a slow connection.
 */
function HeroPhoto({
  photo,
  className,
  priority = false,
}: {
  photo: NonNullable<AfterSpec["photo"]>;
  className?: string;
  /** For the demo at the top of the page: goes ahead of the other photos. */
  priority?: boolean;
}) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      unoptimized
      loading="eager"
      fetchPriority={priority ? "high" : "auto"}
      decoding="sync"
      placeholder="blur"
      className={cn("object-cover", className)}
    />
  );
}

/** The live notice that saves a phone call: free tables, places, appointments. */
function LiveBadge({ text, className }: { text?: string; className?: string }) {
  if (!text) return null;
  return (
    <p
      className={cn(
        "absolute flex items-center gap-[1cqw] bg-[var(--s-bg)]/95 px-[1.8cqw] py-[1.1cqw] text-[1.35cqw] font-medium text-[var(--s-fg)] shadow-[0_0.6cqw_2cqw_rgba(0,0,0,0.18)]",
        className,
      )}
      style={{ borderRadius: "var(--s-radius)" }}
    >
      <span aria-hidden="true" className="block h-[1cqw] w-[1cqw] rounded-full bg-[var(--s-accent)]" />
      {text}
    </p>
  );
}

/** The foot of the page: dishes, plans, treatments or services, with prices. */
function PriceStrip({ spec, priceClassName }: { spec: AfterSpec; priceClassName?: string }) {
  return (
    <div className="grid shrink-0 grid-cols-3 bg-[var(--s-surface)] text-[var(--s-on-surface)]">
      {spec.items.map((item, index) => {
        const featured = spec.featured?.index === index;
        return (
          <div
            key={item.title}
            className={cn(
              "relative px-[3cqw] py-[1.9cqw]",
              index > 0 && "border-l border-[var(--s-surface-line)]",
            )}
          >
            {featured ? (
              <span aria-hidden="true" className="absolute inset-x-0 top-0 block h-[0.4cqw] bg-[var(--s-accent-alt)]" />
            ) : null}
            <p className="flex items-baseline justify-between gap-[1cqw] text-[1.2cqw] tracking-[0.08em] uppercase opacity-70">
              <span>{item.title}</span>
              {featured ? (
                <span className="font-semibold text-[var(--s-accent-alt)] opacity-100">{spec.featured?.label}</span>
              ) : null}
            </p>
            <p
              className={cn(
                "mt-[0.8cqw] text-[2.8cqw] leading-none tabular-nums [font-family:var(--s-display)]",
                priceClassName,
              )}
            >
              {item.meta}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------------------
   The four sites. Each hero uses a real, licensed photograph (`spec.photo`,
   imported from src/assets/work).
   -------------------------------------------------------------------------- */

/**
 * Cevichería. White plaster, Pacific blue and ají amarillo. The copy on the
 * left, the real photograph of the house ceviche on the right half — a
 * restaurant sells with the plate — and the carta with its prices on the one
 * deep-blue band at the foot.
 */
function AfterMenu({ spec }: { spec: AfterSpec }) {
  return (
    <div className="flex h-full w-full flex-col">
      <SiteHeader
        spec={spec}
        className="border-b border-[var(--s-line)]"
        logo={
          <p className="flex items-center gap-[1cqw] text-[2.4cqw] leading-none font-bold tracking-[-0.02em] [font-family:var(--s-display)]">
            {/* A wave for a mark: the sea the fish came from this morning. */}
            <svg viewBox="0 0 24 12" className="h-[1.6cqw] w-[3.2cqw] text-[var(--s-accent)]" aria-hidden="true">
              <path d="M1 7 C4 2 8 2 12 7 S20 12 23 5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
            {spec.brand}
          </p>
        }
      />
      <div className="flex flex-1">
        <div className="flex flex-[1.05] items-center px-[4cqw] py-[2.6cqw]">
          <HeroCopy
            spec={spec}
            headlineClassName="text-[5.6cqw] leading-[1] font-bold tracking-[-0.04em]"
            subClassName="max-w-[40cqw]"
          />
        </div>
        <div className="relative flex-1 overflow-hidden">
          {spec.photo ? (
            <HeroPhoto photo={spec.photo} className="object-[50%_62%]" />
          ) : null}
          <LiveBadge text={spec.badge} className="bottom-[2.4cqw] left-[2.4cqw]" />
        </div>
      </div>
      <PriceStrip spec={spec} priceClassName="font-bold tracking-[-0.02em] text-[var(--s-accent-alt)]" />
    </div>
  );
}

/**
 * Fitness. The room on the full width of the hero, the offer over it, plans
 * and prices at the foot. Iron, chalk and the red of a 25 kg plate.
 */
function AfterPoster({ spec }: { spec: AfterSpec }) {
  return (
    <div className="flex h-full w-full flex-col">
      <SiteHeader
        spec={spec}
        logo={
          <p className="flex items-center gap-[1cqw]">
            <span aria-hidden="true" className="block h-[2.6cqw] w-[2.6cqw] rounded-full border-[0.75cqw] border-[var(--s-accent)]" />
            <span className="text-[2.4cqw] font-bold tracking-[0.04em] uppercase [font-family:var(--s-display)]">
              {spec.brand}
            </span>
          </p>
        }
      />
      <div className="relative flex flex-1 items-center overflow-hidden">
        {/* The photo sits right of the copy, so the plates never run behind the headline. */}
        {spec.photo ? (
          <div className="absolute inset-y-0 right-0 w-[70%]">
            <HeroPhoto photo={spec.photo} className="object-[50%_55%]" priority />
          </div>
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,var(--s-bg)_30%,color-mix(in_srgb,var(--s-bg)_75%,transparent)_45%,transparent_70%)]"
        />
        <HeroCopy
          spec={spec}
          className="relative px-[4cqw]"
          headlineClassName="max-w-[54cqw] text-[5.8cqw] leading-[0.92] font-bold tracking-[-0.04em] uppercase"
          subClassName="max-w-[40cqw] text-[var(--s-fg)]/80"
        />
        <LiveBadge text={spec.badge} className="right-[3cqw] bottom-[2.4cqw]" />
      </div>
      <PriceStrip spec={spec} priceClassName="font-bold" />
    </div>
  );
}

/**
 * Dental clinic. Clinical white and petrol blue. The copy on the left; on the
 * right, edge to edge, a real consultation — the dentist showing the patient
 * the X-ray, which is the promise of the headline — with the next free
 * appointment pinned to it, and treatment prices, not promotions, below.
 */
function AfterClinic({ spec }: { spec: AfterSpec }) {
  const [first, ...rest] = spec.brand.split(" ");

  return (
    <div className="flex h-full w-full flex-col">
      <SiteHeader
        spec={spec}
        className="border-b border-[var(--s-line)]"
        logo={
          <p className="text-[2.3cqw] leading-none tracking-[-0.02em] [font-family:var(--s-display)]">
            <span className="font-bold text-[var(--s-accent)]">{first}</span>{" "}
            <span className="font-medium">{rest.join(" ")}</span>
          </p>
        }
      />
      <div className="flex flex-1">
        <div className="flex flex-[1.05] items-center px-[4cqw] py-[2.6cqw]">
          <HeroCopy
            spec={spec}
            headlineClassName="text-[4.9cqw] leading-[1.04] font-semibold tracking-[-0.035em]"
            subClassName="max-w-[42cqw]"
          />
        </div>
        <div className="relative flex-1 overflow-hidden">
          {spec.photo ? (
            <HeroPhoto photo={spec.photo} className="object-[55%_40%]" />
          ) : null}
          <LiveBadge text={spec.badge} className="bottom-[2.4cqw] left-[2.4cqw]" />
        </div>
      </div>
      <div className="border-t border-[var(--s-line)]">
        <PriceStrip spec={spec} priceClassName="font-semibold tracking-[-0.02em]" />
      </div>
    </div>
  );
}

/**
 * Accounting firm for mypes and pymes. Bone paper, marine ink, old gold, and
 * the double rule of a ledger under the header. The copy names the client's
 * real fear (SUNAT), the trust line under the buttons carries what every
 * estudio leads with — years, clients, credentials — and the right half is an
 * accountant at his desk: a person, not a meeting room. Below, the services
 * people actually hire, each with a "desde" price.
 */
function AfterLedger({ spec }: { spec: AfterSpec }) {
  return (
    <div className="flex h-full w-full flex-col">
      <SiteHeader
        spec={spec}
        logo={
          <p className="text-[2.8cqw] leading-none [font-family:var(--s-display)]">{spec.brand}</p>
        }
      />
      <div aria-hidden="true" className="mx-[4cqw] shrink-0">
        <span className="block h-[0.3cqw] bg-[var(--s-fg)]" />
        <span className="mt-[0.4cqw] block h-px bg-[var(--s-fg)]" />
      </div>

      <div className="flex flex-1">
        <div className="flex flex-[1.05] items-center px-[4cqw] py-[2.6cqw]">
          <HeroCopy
            spec={spec}
            headlineClassName="text-[5.4cqw] leading-[1] tracking-[-0.01em]"
            subClassName="max-w-[40cqw]"
          />
        </div>
        <div className="relative mt-[2cqw] mr-[4cqw] mb-[2.4cqw] flex-1 overflow-hidden">
          {spec.photo ? (
            <HeroPhoto photo={spec.photo} className="object-[50%_50%]" />
          ) : null}
        </div>
      </div>

      <PriceStrip spec={spec} />
    </div>
  );
}
