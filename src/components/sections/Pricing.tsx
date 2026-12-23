import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { included, LAUNCH_SPOTS, plans } from "@/data/pricing";

/**
 * SECTION 07 — PRICING
 *
 * Two prices in the open, right before we ask for the visitor's URL. Rows, not
 * cards: the figure is the loudest thing in each one, and nothing says "most
 * popular", because no one has bought yet.
 *
 * It is also where the page admits the studio is new. That is the reason for
 * the price, so the two are said together.
 */

export function Pricing() {
  return (
    <Section id="pricing" index="07" label="Precios" counter={`${String(plans.length).padStart(2, "0")} opciones`}>
      <Reveal variant="mask" className="max-w-3xl">
        <h2 className="font-display text-headline font-semibold uppercase">
          El precio,
          <br />
          a la vista<span className="text-blue">.</span>
        </h2>
      </Reveal>
      {/* The condition travels with the price, never in the small print. */}
      <Reveal delay={120}>
        <p className="mt-6 max-w-lg text-sub text-pretty">
          Solo para nuestros {LAUNCH_SPOTS} primeros clientes. A cambio, nos dejas mostrar
          el antes y el después.
        </p>
      </Reveal>

      <ul className="mt-16 md:mt-24">
        {plans.map((plan, index) => (
          <Reveal as="li" key={plan.title} delay={index * 70}>
            <div className="grid gap-x-12 gap-y-4 border-t border-line py-8 md:grid-cols-12 md:items-baseline md:py-10">
              <h3 className="font-display text-title font-semibold tracking-[-0.03em] md:col-span-5">
                {plan.title}
              </h3>
              <p className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none font-semibold tracking-[-0.045em] whitespace-nowrap tabular-nums md:order-last md:col-span-3 md:text-right">
                S/&nbsp;{plan.price}
              </p>
              <p className="max-w-sm text-base text-pretty md:col-span-4">{plan.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <div className="grid gap-x-12 gap-y-14 border-t border-line pt-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h3 className="label text-grey">En los dos</h3>
          <ul className="mt-6">
            {included.map((item) => (
              <li key={item} className="border-b border-line py-3 text-base first:border-t">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-md text-base text-grey text-pretty">
            El precio es por toda la web, no por cada página. Tienda, reservas o más de 5
            páginas se cotizan aparte.
          </p>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
          <h3 className="label text-grey">Por qué este precio</h3>
          <p className="mt-6 text-sub text-pretty">
            Somos un estudio nuevo, en Lima. Los ejemplos de esta web son ejercicios
            nuestros, no trabajos para clientes.
          </p>
          <p className="mt-4 text-sub text-pretty">
            Por eso este precio es solo para los {LAUNCH_SPOTS} primeros.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
