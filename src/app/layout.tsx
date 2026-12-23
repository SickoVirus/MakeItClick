import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClickBurst } from "@/components/ui/ClickBurst";
import { CursorLabel } from "@/components/ui/CursorLabel";
import { site, socials } from "@/data/site";
import "./globals.css";

/* The font files live in the repo (src/assets/fonts, all SIL Open Font
   License), so a build never depends on reaching Google Fonts. They are
   Google's own latin subsets, hence the unicode-range: characters outside it
   (→ ↗ ★) fall through to the system font. next/font needs literal values,
   which is why the range is repeated. */
const spaceGrotesk = localFont({
  src: "../assets/fonts/space-grotesk-latin.woff2",
  weight: "500 700",
  variable: "--font-space-grotesk",
  display: "swap",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const inter = localFont({
  src: "../assets/fonts/inter-latin.woff2",
  weight: "400 600",
  variable: "--font-inter",
  display: "swap",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

/* Used only inside the portfolio miniatures, where one of the three
   redesigns calls for a high-contrast serif. One weight, latin only.
   Not preloaded: nothing above the fold uses it, and a preload would compete
   with the hero's own fonts for the first round-trips. */
const instrumentSerif = localFont({
  src: "../assets/fonts/instrument-serif-latin.woff2",
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const title = "Make It Click — Diseño y rediseño web";
const description =
  "Rediseñamos webs de negocios que merecen una presencia digital a su altura.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description,
  applicationName: site.name,
  keywords: [
    "diseño web",
    "rediseño web",
    "diseño web Lima",
    "UX UI",
    "desarrollo frontend",
    "web design Peru",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: site.url,
    siteName: site.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b", // --color-ink; metadata needs a literal, not a CSS var
  colorScheme: "light",
};

const JS_FLAG = "document.documentElement.classList.add('js')";

/** Conservative structured data: only facts that are actually true today. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  description,
  slogan: site.tagline,
  areaServed: "PE",
  availableLanguage: ["es", "en"],
  // Only accounts that exist: a social with no URL yet is simply left out.
  sameAs: socials.flatMap((social) => (social.href ? [social.href] : [])),
  serviceType: [
    "Diseño web",
    "Rediseño web",
    "Diseño UX/UI",
    "Desarrollo frontend",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the inline script below adds `js` to this
    // element's classes before React hydrates, by design.
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint. Scroll reveals may only hide content once
            we know a script is there to reveal it again (see globals.css). */}
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />

        <ClickBurst />
        <CursorLabel />

        <script
          type="application/ld+json"
          // Static, authored above — no user input reaches this string.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
