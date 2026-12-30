"use client";

import Link from "next/link";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import {
  readConsent,
  resetConsent,
  saveConsent,
  subscribeConsent,
  type ConsentChoice,
} from "@/lib/consent";
import { GA_ID, GTM_ID } from "@/lib/google-ids";

type State = ConsentChoice | null | "pending";

/** "pending" no servidor e na hidratação: nada é exibido até ler a escolha. */
function useConsent(): State {
  return useSyncExternalStore<State>(
    subscribeConsent,
    readConsent,
    () => "pending",
  );
}

/** Carrega o Analytics somente depois que a pessoa aceita os cookies. */
export function AnalyticsLoader() {
  const consent = useConsent();
  if (consent !== "granted") return null;

  if (GA_ID) {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-config" strategy="afterInteractive">
          {`gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </>
    );
  }

  if (GTM_ID) {
    return (
      <Script id="gtm-init" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
    );
  }

  return null;
}

export function CookieBanner() {
  const consent = useConsent();
  if (consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-200 bg-white px-6 py-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          Usamos cookies para medir o uso do site (Google Analytics) e exibir
          anúncios (Google AdSense). A ferramenta funciona igual se você
          recusar. Seus arquivos Lattes e ORCID nunca são enviados a esses
          serviços. Detalhes na{" "}
          <Link href="/privacidade" className="underline">
            Política de Privacidade
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => saveConsent("denied")}
            className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => saveConsent("granted")}
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}

/** Link do rodapé para rever ou revogar a escolha. */
export function ManageCookiesButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={resetConsent} className={className}>
      Gerenciar cookies
    </button>
  );
}
