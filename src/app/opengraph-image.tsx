import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * Social card, generated at build time by next/og.
 *
 * Deliberately typographic: no photograph, no logo file to keep in sync.
 *
 * The statement is set on four fixed lines, exactly as in the hero — never
 * left to wrap, because Satori wraps a text run and its trailing span
 * separately and strands the blue full stop at the end of the wrong line.
 *
 * Type is Space Grotesk, read from src/assets/fonts. TTF rather than the
 * page's WOFF2, which Satori cannot read.
 */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
/* Asked for by the static export (see next.config.ts). It was static already. */
export const dynamic = "force-static";
export const alt = "Make It Click — Tu negocio funciona. Tu web también.";

/* Satori renders outside the page, so it cannot read the CSS tokens. These
   mirror them by hand — keep in sync with the @theme block in globals.css.
   The card is set on ink, so its grey is the ink-surface grey. */
const INK = "#0B0B0B"; /* --color-ink */
const PAPER = "#F7F5EF"; /* --color-paper */
const BLUE = "#0066FF"; /* --color-blue */
const ON_BLUE = "#FFFFFF"; /* --color-on-blue */
const GREY = "#8A8A8A"; /* --color-grey-dark */
const LINE = "#232323"; /* --color-line-dark */

const STATEMENT = ["Tu negocio", "funciona.", "Tu web", "también"];
const KICKER = ["Make It Click", "Diseño y rediseño web"];
const VALUE = "Rediseñamos webs de negocios que merecen una presencia digital a su altura.";
const CTA = "Envía tu web →";

function loadSpaceGrotesk(weight: 500 | 600) {
  return readFile(join(process.cwd(), `src/assets/fonts/space-grotesk-${weight}.ttf`));
}

export default async function OpengraphImage() {
  const [medium, semibold] = await Promise.all([
    loadSpaceGrotesk(500),
    loadSpaceGrotesk(600),
  ]);
  const fonts = [
    { name: "Space Grotesk", data: medium, weight: 500 as const, style: "normal" as const },
    { name: "Space Grotesk", data: semibold, weight: 600 as const, style: "normal" as const },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          color: PAPER,
          padding: "60px 80px 64px",
          fontFamily: "Space Grotesk",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 20,
            borderBottom: `1px solid ${LINE}`,
            fontSize: 20,
            fontWeight: 500,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: GREY,
          }}
        >
          <span>{KICKER[0]}</span>
          <span>{KICKER[1]}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {STATEMENT.map((line, index) => (
            <div
              key={line}
              style={{
                display: "flex",
                fontSize: 84,
                lineHeight: 0.9,
                fontWeight: 600,
                letterSpacing: -3,
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}
            >
              {line}
              {/* The one full stop that gets to be blue — kept on its line. */}
              {index === STATEMENT.length - 1 ? <span style={{ color: BLUE }}>.</span> : null}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 48,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 500,
              lineHeight: 1.3,
              color: GREY,
              maxWidth: 640,
            }}
          >
            {VALUE}
          </div>
          <div
            style={{
              display: "flex",
              flexShrink: 0,
              background: BLUE,
              color: ON_BLUE,
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: 2,
              textTransform: "uppercase",
              padding: "16px 26px",
              borderRadius: 4,
            }}
          >
            {CTA}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
