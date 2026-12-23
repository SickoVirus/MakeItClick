export type Plan = {
  title: string;
  /** Final price in soles. Peruvian law (29571) wants the total on display, taxes included. */
  price: number;
  body: string;
};

/** How many clients get these prices. Take the section down, or raise them, after that. */
export const LAUNCH_SPOTS = 3;

/** The main offer goes first. */
export const plans: Plan[] = [
  {
    title: "Web completa",
    price: 900,
    body: "Hasta 5 páginas separadas. Por ejemplo: Inicio, Servicios, Nosotros, Preguntas y Contacto.",
  },
  {
    title: "Web de una página",
    price: 450,
    body: "Todo junto: deslizas y ves qué haces, dónde estás y cómo contactarte.",
  },
];

/** Only what we already commit to. No deadlines, warranties or revision counts yet. */
export const included = [
  "Reordenamos lo que ya tiene tu web.",
  "Diseñamos y construimos tu web nueva, pensada primero para el celular.",
  "Conservas tu dominio.",
  "Plazo y forma de pago por escrito, antes de empezar.",
];
