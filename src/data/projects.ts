/**
 * Selected work.
 *
 * Every entry is a CONCEPT REDESIGN — our own exercise, no real client,
 * no real brand represented. Do not present these as case studies.
 *
 * The `before` / `after` states are rendered as live miniature interfaces
 * (see components/ui/MiniSite.tsx), not screenshots.
 *
 * --------------------------------------------------------------------------
 * ART DIRECTION IS PART OF THE DATA
 * --------------------------------------------------------------------------
 * Each redesign carries its own palette, typeface and layout. A restaurant
 * should not come out looking like a dental clinic, and neither should come
 * out looking like us. Three sectors, three directions — that is the point
 * of the section, and it is why `art` lives here rather than in the
 * component: the range is content, not styling.
 *
 * None of these palettes are the Make It Click palette. Ours is the frame;
 * theirs is the work.
 */

import type { StaticImageData } from "next/image";
import arenasPhoto from "@/assets/work/arenas-cliente.webp";
import cevichePhoto from "@/assets/work/mar-de-pimentel-ceviche.webp";
import dentalPhoto from "@/assets/work/norte-dental-consulta.webp";
import fuerzaPhoto from "@/assets/work/fuerza-box.webp";

export type SiteContent = {
  /** Placeholder brand shown inside the miniature. Archetype, not a client. */
  brand: string;
  nav: string[];
  headline: string;
  /** One short support line. Keep it under ~90 characters. */
  sub: string;
  cta: string;
  /** Three cards / services / dishes — whatever the sector calls them. */
  items: { title: string; meta: string }[];
  /** Small proof row under the fold of the miniature. */
  footnote: string;
};

/** The four ways a small-business website is usually bad. */
export type BeforeFlavor = "gradient" | "promo" | "corporate" | "builder";

export type BeforeSpec = SiteContent & { flavor: BeforeFlavor };

export type Palette = {
  bg: string;
  /** Secondary surface: cards, panels, inset blocks. */
  surface: string;
  fg: string;
  muted: string;
  line: string;
  accent: string;
  /** Text that sits on top of `accent`. */
  accentFg: string;
  /** Optional warm second accent, for a layout that needs one on a dark panel. */
  accentAlt?: string;
  /** Text on `surface`, where the surface is dark on a light page. Defaults to `fg`. */
  onSurface?: string;
};

export type AfterArt = {
  palette: Palette;
  /** Which redesign layout renders this site. */
  layout: "menu" | "clinic" | "ledger" | "poster";
  display: "serif" | "grotesk";
  /** Corner radius for this brand, in px. Soft for care, sharp for money. */
  radius: string;
};

/**
 * A redesign is a real website of its sector, done properly: the menu its
 * customers expect, WhatsApp, the one action that makes money, trust, and the
 * prices people would otherwise have to ask for.
 *
 * `nav` is the header menu; its LAST entry is the header's button.
 * `items` is the strip at the foot of the page: dishes, plans, treatments or
 * services, each with its price in `meta`.
 * `footnote` is the trust line under the buttons (reviews, hours, credentials).
 */
export type AfterSpec = SiteContent & {
  art: AfterArt;
  /** Small line over the headline: where, and what kind of business. */
  kicker: string;
  /** Optional words of `headline` to set in the accent colour. Must occur in it. */
  highlight?: string;
  /** The quieter second button beside `cta`. */
  secondaryCta: string;
  /** A short live notice over the hero, such as today's free places. */
  badge?: string;
  /** Which entry of `items` to mark, and with what words. */
  featured?: { index: number; label: string };
  /**
   * A real photograph for the hero, licensed for commercial use. Imported from
   * src/assets/work: WebP already at display size (originals in public/work).
   */
  photo?: { src: StaticImageData; alt: string };
};

export type Project = {
  /** Catalogue number. MIC / 001. */
  id: string;
  sector: string;
  /** Short editorial line: what the redesign actually fixes. */
  premise: string;
  /** The two or three moves that carry the redesign. Kept terse. */
  moves: string[];
  /** One line naming the direction, shown with the work. */
  direction: string;
  before: BeforeSpec;
  after: AfterSpec;
  /** Optional real screenshots — take priority over the rendered miniature. */
  beforeImage?: string;
  afterImage?: string;
};

export const projects: Project[] = [
  {
    id: "001",
    sector: "Cevichería",
    premise: "Una cevichería llena cada mediodía, con una web que nadie usa para reservar.",
    moves: ["Reserva en primer plano", "Platos y precios en portada", "Mesas libres de hoy, sin llamar"],
    direction: "Cal blanca, azul Pacífico y ají amarillo. El ceviche vende; la reserva y los precios cierran la visita.",
    before: {
      flavor: "gradient",
      brand: "Mar de Pimentel",
      nav: ["Inicio", "Nosotros", "Galería", "Carta", "Contáctenos", "Links"],
      headline: "Bienvenidos a nuestro sitio web oficial",
      sub: "Somos un restaurante con más de 20 años ofreciendo la mejor calidad y servicio a todos nuestros clientes en un ambiente familiar y acogedor para toda la familia.",
      cta: "Click aquí",
      items: [
        { title: "Nuestra Historia", meta: "Leer más »" },
        { title: "Galería de Fotos", meta: "Leer más »" },
        { title: "Horarios", meta: "Leer más »" },
      ],
      footnote: "Síganos en nuestras redes sociales · Visitas: 048271",
    },
    after: {
      brand: "Mar de Pimentel",
      nav: ["Carta", "Reservas", "Nosotros", "Ubicación", "Reservar"],
      kicker: "Cevichería norteña · Miraflores",
      /* A no-break space after "a": it must never end a line on its own. */
      headline: "Mesa para dos, a la una.",
      highlight: "a la una.",
      sub: "Ceviche de pesca del día con chicharrón de calamar, como en Chiclayo, desde 2004. Reserva en treinta segundos, sin llamar.",
      cta: "Reservar mesa",
      secondaryCta: "Ver la carta",
      badge: "Hoy · Mesas libres a las 13:00",
      /** The hero photograph: the dish the house is known for. */
      photo: {
        src: cevichePhoto,
        alt: "Ceviche con chicharrón de calamar, camote y choclo",
      },
      /** In this layout the items are the menu: dish and price. */
      items: [
        { title: "Ceviche clásico", meta: "S/ 42" },
        { title: "Ceviche mixto", meta: "S/ 52" },
        { title: "Arroz con mariscos", meta: "S/ 48" },
      ],
      featured: { index: 1, label: "De la casa" },
      footnote: "★ 4,8 en Google · 1.240 reseñas · Mar — Dom 11:30 — 17:00",
      art: {
        layout: "menu",
        /* A cevichería is lunch by the sea, not dinner by candlelight: a bold
           sans, white plaster, the blue of the Pacific and ají amarillo. */
        display: "grotesk",
        radius: "10px",
        palette: {
          bg: "#f6f7f4",
          surface: "#0b3a5b",
          fg: "#0c2436",
          muted: "#536676",
          line: "#dbe3e6",
          accent: "#0a6aa1",
          accentFg: "#ffffff",
          accentAlt: "#f4c04a",
          onSurface: "#f1f6f8",
        },
      },
    },
  },
  {
    id: "002",
    sector: "Salud dental",
    premise: "Una clínica que da confianza en persona y la pierde en la primera pantalla.",
    moves: ["Confianza antes que promociones", "Precios de tratamientos a la vista", "Agenda en línea, sin llamar"],
    direction: "Blanco clínico y azul petróleo. Una consulta real en portada: seria, sin ser fría.",
    before: {
      flavor: "promo",
      brand: "Norte Dental",
      nav: ["Home", "Servicios", "Doctores", "Promociones", "Blog", "FAQ"],
      headline: "¡¡Tu sonrisa es nuestra prioridad!!",
      sub: "Ofrecemos todos los tratamientos dentales con tecnología de última generación y los mejores especialistas certificados a precios accesibles para toda la familia.",
      cta: "Solicite su cita ahora",
      items: [
        { title: "Ortodoncia", meta: "Ver más" },
        { title: "Implantes", meta: "Ver más" },
        { title: "Blanqueamiento", meta: "Ver más" },
      ],
      footnote: "¡PROMOCIÓN! 20% dscto · Llámenos hoy mismo",
    },
    after: {
      brand: "Norte Dental",
      nav: ["Tratamientos", "Especialistas", "Precios", "Contacto", "Agendar cita"],
      kicker: "Clínica dental · San Isidro",
      headline: "Te explicamos todo antes de tocar un diente.",
      highlight: "antes de tocar un diente.",
      sub: "Ves tu radiografía en pantalla y te damos el presupuesto por escrito, sin sorpresas. Ortodoncia, implantes y odontología general.",
      cta: "Agendar evaluación",
      secondaryCta: "Ver tratamientos",
      badge: "Próxima cita libre · Hoy 16:30",
      /** The hero photograph: a real consultation. Unsplash License, by Caroline LM. */
      photo: {
        src: dentalPhoto,
        alt: "Un dentista le muestra a su paciente la radiografía en la pantalla",
      },
      /** In this layout the items are treatments, with their price. */
      items: [
        { title: "Evaluación", meta: "S/ 60" },
        { title: "Limpieza dental", meta: "S/ 120" },
        { title: "Ortodoncia, cuota", meta: "S/ 250" },
      ],
      featured: { index: 0, label: "Primera visita" },
      footnote: "★ 4,9 en Google · 580 reseñas · Especialistas colegiados",
      art: {
        layout: "clinic",
        display: "grotesk",
        /* Clinical white and petrol blue, square-ish corners: a practice, not an app. */
        radius: "6px",
        palette: {
          bg: "#ffffff",
          surface: "#f1f5f6",
          fg: "#10242c",
          muted: "#5a6c73",
          line: "#dde5e8",
          accent: "#155e75",
          accentFg: "#ffffff",
        },
      },
    },
  },
  {
    id: "003",
    sector: "Estudio contable",
    premise: "Un estudio contable serio que online se ve igual que su competencia.",
    moves: ["El miedo del cliente, en el titular", "Confianza en una línea", "Precios desde, sin cotizar"],
    direction: "Papel hueso, tinta marina y oro viejo. Un contador de verdad en portada: serio y cercano.",
    before: {
      flavor: "corporate",
      brand: "Arenas & Co.",
      nav: ["Inicio", "Quiénes somos", "Servicios", "Clientes", "Noticias", "Contacto"],
      headline: "Soluciones integrales para su empresa",
      sub: "Brindamos asesoría contable, tributaria, laboral y financiera con un equipo multidisciplinario comprometido con el crecimiento sostenible de su organización.",
      cta: "Más información",
      items: [
        { title: "Asesoría Contable", meta: "+" },
        { title: "Asesoría Tributaria", meta: "+" },
        { title: "Asesoría Laboral", meta: "+" },
      ],
      footnote: "Todos los derechos reservados · Diseñado por WebPerú",
    },
    after: {
      brand: "Arenas & Co.",
      nav: ["Servicios", "Equipo", "Clientes", "Contacto", "Agenda una reunión"],
      kicker: "Estudio contable · San Isidro",
      /* A no-break space before SUNAT: it must never end up alone on a line. */
      headline: "Tu contabilidad al día. Sin multas de\u00a0SUNAT.",
      highlight: "Sin multas de\u00a0SUNAT.",
      sub: "Contabilidad, tributos y planilla para mypes, pymes y emprendedores. Te respondemos en 24 horas, en persona o por videollamada.",
      cta: "Habla con un contador",
      secondaryCta: "Ver servicios",
      /** The hero photograph: the accountant, at work. Unsplash License. */
      photo: {
        src: arenasPhoto,
        alt: "Un contador del estudio conversa con un cliente en su escritorio",
      },
      /** In this layout the items are the services, with their price. */
      items: [
        { title: "Contabilidad mensual", meta: "desde S/ 450" },
        { title: "Tributos y SUNAT", meta: "desde S/ 250" },
        { title: "Planilla, por trabajador", meta: "S/ 15" },
      ],
      featured: { index: 0, label: "Más pedido" },
      /** The trust line every estudio carries: years, clients, credentials, how you are seen. */
      footnote: "+20 años · 140 empresas · Contadores colegiados · Presencial o virtual",
      art: {
        layout: "ledger",
        display: "serif",
        radius: "0px",
        palette: {
          bg: "#e9e0cc",
          surface: "#13223b",
          fg: "#13223b",
          muted: "#5f6573",
          line: "#c9bc9f",
          accent: "#9a6b1f",
          accentFg: "#f3eee3",
          onSurface: "#f3eee3",
        },
      },
    },
  },
];

/**
 * The hero demonstration.
 *
 * Deliberately NOT one of the projects above. The hero is the first thing
 * anyone sees; if it showed the same business that opens Selected Work, the
 * portfolio would feel half as deep as it is. Its own sector, its own
 * palette, its own layout.
 *
 * It is a concept like everything else here, and the hero labels it as one.
 */
export const heroDemo: Project = {
  id: "000",
  sector: "Fitness",
  premise: "Un box lleno a las seis de la mañana, con una web que parece de otro negocio.",
  moves: ["La clase gratis, primero", "Precios a la vista", "Cupos de hoy, sin llamar"],
  direction: "Hierro, tiza y rojo de disco. La foto vende el ambiente; los precios y los cupos cierran la visita.",
  before: {
    flavor: "builder",
    brand: "Fuerza",
    nav: ["Home", "Nosotros", "Clases", "Horarios", "Precios", "Contacto"],
    headline: "Bienvenidos a Fuerza",
    sub: "Tu viaje fitness comienza aquí. Contamos con los mejores equipos y entrenadores certificados para ayudarte a alcanzar todos tus objetivos de forma saludable.",
    cta: "Comenzar ahora",
    items: [
      { title: "Calidad", meta: "Saber más" },
      { title: "Pasión", meta: "Saber más" },
      { title: "Resultados", meta: "Saber más" },
    ],
    footnote: "Hecho con ♥ · Powered by SiteBuilder",
  },
  after: {
    brand: "Fuerza",
    /** The usual gym menu; the last entry is the header's button. */
    nav: ["Clases", "Horarios", "Planes", "Coaches", "Clase gratis"],
    kicker: "Barranco · Lima",
    headline: "Tu primera clase va por nuestra cuenta.",
    highlight: "por nuestra cuenta.",
    sub: "Fuerza y acondicionamiento en Barranco. Grupos de máximo 12, siempre con coach.",
    cta: "Reserva tu clase gratis",
    secondaryCta: "Ver horarios",
    featured: { index: 1, label: "Más elegido" },
    badge: "Hoy 07:00 · Quedan 3 cupos",
    /** The hero photograph: the room, mid-class. Unsplash License, by Redd Francisco. */
    photo: {
      src: fuerzaPhoto,
      alt: "Barra cargada en el piso del box, con gente entrenando al fondo",
    },
    /** In this layout the items are the plans: name, and price. */
    items: [
      { title: "8 clases al mes", meta: "S/ 180" },
      { title: "Ilimitado al mes", meta: "S/ 260" },
      { title: "Clase suelta", meta: "S/ 35" },
    ],
    footnote: "★ 4,9 en Google · 312 reseñas",
    art: {
      layout: "poster",
      display: "grotesk",
      radius: "0px",
      palette: {
        bg: "#151513",
        surface: "#1f1f1c",
        fg: "#eeebe3",
        muted: "#8f8c84",
        line: "#2f2e2a",
        accent: "#e2412d",
        accentFg: "#fff6f1",
      },
    },
  },
};
