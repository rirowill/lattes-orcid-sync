// Leitura do .bib que a própria pessoa exporta do ORCID. Roda no navegador,
// sem consultar a API do ORCID.
import { normalizarDoi, normalizarTitulo } from "./producao";

export interface OrcidWork {
  titulo?: string;
  ano?: number;
  doi?: string;
}

function limparLatex(valor: string): string {
  return valor
    .replace(/\\[`'^"~=.]\s*\{?\\?([A-Za-z])\}?/g, "$1")
    .replace(/\\[cvuHk]\s*\{([A-Za-z])\}/g, "$1")
    .replace(/\\([&%$#_{}])/g, "$1")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Lê o valor que começa em `inicio`: {com chaves aninhadas}, "entre aspas" ou solto. */
function lerValor(texto: string, inicio: number): { valor: string; fim: number } {
  const abre = texto[inicio];
  if (abre !== "{" && abre !== '"') {
    const m = /[,}\n]/.exec(texto.slice(inicio));
    const fim = m ? inicio + m.index : texto.length;
    return { valor: texto.slice(inicio, fim), fim };
  }
  let nivel = 0;
  for (let i = inicio + 1; i < texto.length; i++) {
    const c = texto[i];
    if (c === "\\") i++;
    else if (c === "{") nivel++;
    else if (c === "}" && nivel > 0) nivel--;
    else if (nivel === 0 && c === (abre === "{" ? "}" : '"')) {
      return { valor: texto.slice(inicio + 1, i), fim: i + 1 };
    }
  }
  return { valor: texto.slice(inicio + 1), fim: texto.length };
}

export function lerBibtex(texto: string): OrcidWork[] {
  const obras: OrcidWork[] = [];
  const entradas = texto.split(/^\s*@(?=[A-Za-z]+\s*[{(])/m).slice(1);
  for (const entrada of entradas) {
    if (/^(comment|string|preamble)\b/i.test(entrada)) continue;
    const campos: Record<string, string> = {};
    const campo = /[,\s]([A-Za-z][\w-]*)\s*=\s*/g;
    let m: RegExpExecArray | null;
    while ((m = campo.exec(entrada))) {
      const { valor, fim } = lerValor(entrada, campo.lastIndex);
      campos[m[1].toLowerCase()] ??= valor;
      campo.lastIndex = fim;
    }
    const titulo = campos.title ? limparLatex(campos.title) : undefined;
    const ano = Number(/\d{4}/.exec(campos.year ?? "")?.[0]) || undefined;
    const doi = normalizarDoi(campos.doi?.replace(/\\_/g, "_").replace(/[{}]/g, ""));
    if (titulo || doi) obras.push({ titulo, ano, doi });
  }
  return obras;
}

/** Grupos de obras do .bib com o mesmo DOI ou, sem DOI, o mesmo título e ano. */
export function duplicatasOrcid(obras: OrcidWork[]): OrcidWork[][] {
  const grupos = new Map<string, OrcidWork[]>();
  for (const obra of obras) {
    const chave = obra.doi ?? `${normalizarTitulo(obra.titulo)}:${obra.ano ?? ""}`;
    grupos.set(chave, [...(grupos.get(chave) ?? []), obra]);
  }
  return [...grupos.values()].filter((g) => g.length > 1);
}
