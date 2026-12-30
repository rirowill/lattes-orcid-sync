/**
 * IDs do Google Analytics. São públicos (aparecem no HTML), mas só valem se
 * seguirem o formato esperado, pois entram em um script.
 *
 * - NEXT_PUBLIC_GA_ID: ID de medição do GA4 (G-XXXXXXXXXX). Se existir, o
 *   Analytics é carregado direto e o Tag Manager não é usado.
 * - NEXT_PUBLIC_GTM_ID: contêiner do Tag Manager (GTM-XXXXXXX). A tag do GA4
 *   é configurada dentro do contêiner, disparando em "All Pages".
 */

function pick(value: string | undefined, pattern: RegExp): string {
  const id = value?.trim() ?? "";
  return pattern.test(id) ? id : "";
}

export const GA_ID = pick(process.env.NEXT_PUBLIC_GA_ID, /^G-[A-Z0-9]{4,20}$/);

export const GTM_ID =
  pick(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]{4,20}$/) ||
  "GTM-MD6S7FDJ";
