import type { OrcidWork } from "./orcid-bib";
import { normalizarDoi, normalizarTitulo, type Item } from "./producao";

export type StatusSincronizacao = "sincronizado" | "divergente" | "duvidoso" | "apenas_lattes" | "apenas_orcid";

export interface ItemComparado {
  status: StatusSincronizacao;
  lattes?: Item;
  orcid?: OrcidWork;
  diferencas: string[];
}

function semelhanca(a: string, b: string): number {
  const x = new Set(a.split(" "));
  const y = new Set(b.split(" "));
  const comuns = [...x].filter((p) => y.has(p)).length;
  return comuns / (x.size + y.size - comuns);
}

function diferencas(l: Item, o: OrcidWork): string[] {
  const lista: string[] = [];
  if (l.ano && o.ano && l.ano !== o.ano) lista.push(`Ano: ${l.ano} no Lattes, ${o.ano} no ORCID`);
  const doi = normalizarDoi(o.doi);
  if (l.doi && doi && l.doi !== doi) lista.push(`DOI: ${l.doi} no Lattes, ${doi} no ORCID`);
  if (l.doi && !doi) lista.push("DOI falta no ORCID");
  if (!l.doi && doi && l.tipo === "artigo") lista.push(`DOI falta no Lattes: ${doi}`);
  return lista;
}

/**
 * Cruza os itens do Lattes com as obras do .bib do ORCID, um para um:
 * primeiro por DOI, depois por título igual e por fim por título parecido.
 */
export function compararProducao(itens: Item[], obras: OrcidWork[]): ItemComparado[] {
  const livres = new Set(obras);
  const pares = new Map<Item, { obra: OrcidWork; duvida: boolean }>();

  const casar = (criterio: (l: Item, o: OrcidWork) => boolean, duvida = false) => {
    for (const item of itens) {
      if (pares.has(item)) continue;
      const obra = [...livres].find((o) => criterio(item, o));
      if (obra) {
        livres.delete(obra);
        pares.set(item, { obra, duvida });
      }
    }
  };

  casar((l, o) => !!l.doi && l.doi === normalizarDoi(o.doi));
  casar((l, o) => normalizarTitulo(l.titulo) === normalizarTitulo(o.titulo));
  casar((l, o) => {
    if (l.ano && o.ano && Math.abs(l.ano - o.ano) > 1) return false;
    return semelhanca(normalizarTitulo(l.titulo), normalizarTitulo(o.titulo)) >= 0.7;
  }, true);

  const resultado: ItemComparado[] = itens.map((item) => {
    const par = pares.get(item);
    if (!par) return { status: "apenas_lattes", lattes: item, diferencas: [] };
    const difs = diferencas(item, par.obra);
    const status = par.duvida ? "duvidoso" : difs.length ? "divergente" : "sincronizado";
    return { status, lattes: item, orcid: par.obra, diferencas: difs };
  });

  for (const obra of livres) resultado.push({ status: "apenas_orcid", orcid: obra, diferencas: [] });
  return resultado;
}
