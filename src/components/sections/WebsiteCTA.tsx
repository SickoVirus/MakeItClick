"use client";

import { useId, useRef, useState } from "react";
import { Section } from "@/components/layout/Section";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { buildMessage, copyText, isPlausibleUrl, MAX_URL_LENGTH } from "@/lib/submit";
import { site } from "@/data/site";

/**
 * SECTION 08 — SEND US YOUR WEBSITE
 *
 * One field: the URL. No name, no company, no phone, no "how did you hear
 * about us" — an Instagram message already says who is writing.
 *
 * The button is a real link to our chat, so no popup blocker can stop it. On
 * the way out it copies the message (lib/submit.ts); this page then says what
 * to do with it, and stays useful if the copy or the chat failed.
 */

const WHAT_HAPPENS = [
  "Miramos tu web con calma.",
  "Te decimos las tres cosas que cambiaríamos.",
  "Si tiene sentido seguir, seguimos.",
];

const LINK =
  "text-paper underline decoration-line-dark underline-offset-4 transition-colors hover:text-blue-on-ink hover:decoration-blue-on-ink";

export function WebsiteCTA() {
  const inputId = useId();
  const hintId = `${inputId}-hint`;
  const messageId = `${inputId}-message`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<{ text: string; copied: boolean } | null>(null);

  function onSend(event: React.MouseEvent) {
    if (!isPlausibleUrl(value)) {
      event.preventDefault();
      setSent(null);
      setError(
        value.trim()
          ? "Eso no parece una dirección web. Prueba así: tunegocio.com"
          : "Escribe la dirección de tu web. Por ejemplo: tunegocio.com",
      );
      // Back to the field, so the fix is one keystroke away.
      inputRef.current?.focus();
      return;
    }

    const text = buildMessage(value);
    setError(null);
    setSent({ text, copied: copyText(text) });
  }

  return (
    <Section id="send" index="08" label="Envía tu web" tone="ink" counter="Un campo">
      <div className="grid gap-x-12 gap-y-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal
            variant="mask"
            as="h2"
            className="font-display text-headline font-semibold uppercase"
          >
            ¿Tu web hace click<span className="text-blue">?</span>
          </Reveal>

          {/* Enter in the field presses the button: the form's first link. */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              event.currentTarget.querySelector("a")?.click();
            }}
            className="mt-14 sm:mt-20"
            noValidate
          >
            <label htmlFor={inputId} className="label block text-grey-dark">
              Tu web
            </label>

            {/* The underline is the field. Focusing the input turns it blue and
                doubles it (a shadow, so nothing below moves) — the input's own
                outline is off, and this is what replaces it. */}
            <div className="mt-4 border-b border-line-dark pb-5 transition-[border-color,box-shadow] duration-200 has-[input:focus-visible]:border-blue has-[input:focus-visible]:shadow-[0_1px_0_0_var(--color-blue)]">
              <input
                ref={inputRef}
                id={inputId}
                name="website"
                type="text"
                inputMode="url"
                enterKeyHint="send"
                autoComplete="url"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                maxLength={MAX_URL_LENGTH}
                placeholder="tunegocio.com"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                  setError(null);
                  setSent(null);
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={`${hintId} ${messageId}`}
                className="w-full min-w-0 border-0 bg-transparent p-0 font-display text-title font-medium tracking-[-0.03em] text-paper outline-none placeholder:text-grey-dark"
              />
            </div>

            {/* Before the button and always there: once it is pressed, the
                visitor is in Instagram, looking at an empty chat. */}
            <p id={hintId} className="mt-6 max-w-md text-base text-paper text-pretty">
              Copiamos tu mensaje y se abre nuestro chat, vacío. Pégalo ahí y envíalo.
            </p>

            <ActionLink
              href={site.instagramDm}
              external
              onClick={onSend}
              variant="inverse"
              cursorLabel="Abrir"
              className="mt-6 w-full sm:w-auto"
            >
              Copiar y abrir Instagram
            </ActionLink>

            <div id={messageId} className="mt-5 text-sm break-words" aria-live="polite">
              {error ? (
                <p className="text-blue-on-ink">{error}</p>
              ) : sent ? (
                <>
                  <p className="text-paper">
                    {sent.copied
                      ? "Mensaje copiado. Pégalo en el chat y envíalo."
                      : "Copia este mensaje, pégalo en el chat y envíalo."}
                  </p>
                  <p className="mt-4 border-l border-line-dark pl-4 text-base text-paper select-all">
                    {sent.text}
                  </p>
                  <p className="mt-4 text-grey-dark">
                    ¿No se abrió el chat?{" "}
                    {/* Same tab on purpose: it works where new tabs are blocked. */}
                    <a href={site.instagramDm} data-burst className={LINK}>
                      Ábrelo aquí
                    </a>{" "}
                    o escríbenos a{" "}
                    <a href={`mailto:${site.contactEmail}`} data-burst className={LINK}>
                      {site.contactEmail}
                    </a>
                    .
                  </p>
                </>
              ) : null}
            </div>
          </form>
        </div>

        <Reveal delay={140} className="lg:col-span-4 lg:col-start-9">
          <p className="label text-grey-dark">Qué pasa después</p>
          <ol className="mt-6">
            {WHAT_HAPPENS.map((item, index) => (
              <li
                key={item}
                className="flex items-baseline gap-5 border-t border-line-dark py-4 last:border-b"
              >
                <span className="label text-blue-on-ink tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base text-pretty">{item}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-xs text-sm text-grey-dark text-pretty">
            ¿No usas Instagram? Mándanos tu web a{" "}
            <a href={`mailto:${site.contactEmail}`} data-burst className={LINK}>
              {site.contactEmail}
            </a>
            .
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
