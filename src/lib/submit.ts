/**
 * "Envía tu web" — how the address reaches us.
 *
 * Instagram gives no way to prefill a chat from a link, so the button copies
 * the message and opens the conversation: the visitor pastes and sends. No
 * backend, no cost, and the reply lands where they already talk to people.
 */

export function normalizeUrl(raw: string) {
  return raw.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}

/** Longer than any real homepage URL; stops a pasted essay reaching the inbox. */
export const MAX_URL_LENGTH = 300;

/**
 * Deliberately permissive: `domain.tld`, optional subdomain, optional path.
 * Letters are Unicode-aware — `cevichería.pe` is a real kind of Peruvian
 * domain, and an ASCII-only check would turn that owner away at the door.
 * An Instagram or Facebook page passes too; for many businesses it is the site.
 */
export function isPlausibleUrl(raw: string) {
  const value = normalizeUrl(raw);
  if (value.length === 0 || value.length > MAX_URL_LENGTH) return false;
  return /^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+(\/\S*)?$/u.test(value);
}

/** The address goes last, with nothing after it, so chat apps link it cleanly. */
export function buildMessage(raw: string) {
  return `Hola. ¿Qué tres cosas cambiarían de mi web? ${normalizeUrl(raw)}`;
}

/**
 * Copies synchronously, inside the click. `navigator.clipboard` is async: the
 * chat takes the focus before it finishes, and the in-app browsers of TikTok
 * and Instagram often block it. When this returns false, the page shows the
 * message to copy by hand.
 */
export function copyText(text: string) {
  const previous = document.activeElement;
  const area = document.createElement("textarea");
  area.value = text;
  area.readOnly = true;
  // 16px: anything smaller makes iOS zoom the page on focus.
  area.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
  document.body.append(area);
  area.select();
  area.setSelectionRange(0, text.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    // Blocked by the browser. Same outcome as `false`.
  }

  area.remove();
  if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
  return copied;
}
