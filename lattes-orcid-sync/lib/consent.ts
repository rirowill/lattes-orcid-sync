/**
 * Consentimento de cookies (Google Analytics e AdSense).
 *
 * O padrão é "negado". A escolha fica só no navegador (localStorage) e é
 * repassada ao Google pelo Consent Mode v2.
 */

export type ConsentChoice = "granted" | "denied";

export const CONSENT_KEY = "l2o_consent";

const GRANTED = {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
} as const;

const DENIED = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
} as const;

/**
 * Script inline do <head>. Roda antes do AdSense e do Analytics: define o
 * consentimento como negado e, se a pessoa já aceitou antes, restaura a
 * escolha.
 */
export const CONSENT_INIT_SCRIPT = `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',${JSON.stringify({ ...DENIED, wait_for_update: 500 })});
gtag('set','ads_data_redaction',true);
try{if(localStorage.getItem('${CONSENT_KEY}')==='granted'){gtag('consent','update',${JSON.stringify(GRANTED)});}}catch(e){}`;

const listeners = new Set<() => void>();

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function subscribeConsent(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function notify() {
  listeners.forEach((listener) => listener());
}

function updateGoogle(choice: ConsentChoice) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", choice === "granted" ? GRANTED : DENIED);
}

export function saveConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Sem armazenamento: a escolha vale só nesta página.
  }
  updateGoogle(choice);
  notify();
}

/** Revoga o consentimento e volta a exibir o banner. */
export function resetConsent() {
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // ignora
  }
  updateGoogle("denied");
  notify();
}
