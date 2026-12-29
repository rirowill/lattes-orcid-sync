import type { CurriculoLattes, Autor } from "./lattes-parser";
import { cleanLattesText } from "./lattes-format";

export type TipoProducao = "artigo" | "livro" | "capitulo" | "evento";

export const TIPOS: { id: TipoProducao; nome: string }[] = [
  { id: "artigo", nome: "Artigos" },
  { id: "livro", nome: "Livros" },
  { id: "capitulo", nome: "Capítulos" },
  { id: "evento", nome: "Trabalhos em eventos" },
];

const CHAVES = {
  artigo: "artigosPublicados",
  livro: "livrosPublicados",
  capitulo: "capitulosDeLivros",
  evento: "trabalhosEmEventos",
} as const;

export interface Item {
  tipo: TipoProducao;
  indice: number;
  titulo: string;
  ano?: number;
  doi?: string;
  veiculo?: string;
  autores: string[];
}

export function normalizarDoi(doi: string | undefined): string | undefined {
  const limpo = doi
    ?.trim()
    .toLowerCase()
    .replace(/^doi:\s*/, "")
    .replace(/^https?:\/\/(dx\.)?doi\.org\//, "");
  return limpo || undefined;
}

export function normalizarTitulo(titulo: string | undefined): string {
  return (titulo ?? "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function nomes(autores: Autor[]): string[] {
  return [...autores]
    .sort((a, b) => (a.ordemDeAutoria ?? 0) - (b.ordemDeAutoria ?? 0))
    .map((a) => cleanLattesText(a.nomeCompleto) || cleanLattesText(a.nomeParaCitacao) || "")
    .filter(Boolean);
}

export function listarItens(curriculo: CurriculoLattes): Item[] {
  const p = curriculo.producaoBibliografica;
  const item = (
    tipo: TipoProducao,
    indice: number,
    o: { titulo?: string; ano?: number; autores: Autor[] },
    veiculo?: string,
    doi?: string,
  ): Item => ({
    tipo,
    indice,
    titulo: cleanLattesText(o.titulo) || "(sem título)",
    ano: o.ano,
    doi: normalizarDoi(doi),
    veiculo: cleanLattesText(veiculo) || undefined,
    autores: nomes(o.autores),
  });
  return [
    ...p.artigosPublicados.map((o, i) => item("artigo", i, o, o.periodico, o.doi)),
    ...p.livrosPublicados.map((o, i) => item("livro", i, o, o.editora)),
    ...p.capitulosDeLivros.map((o, i) => item("capitulo", i, o, o.tituloDoLivro)),
    ...p.trabalhosEmEventos.map((o, i) => item("evento", i, o, o.nomeDoEvento)),
  ];
}

/** Devolve um currículo contendo apenas os itens escolhidos (para reaproveitar as exportações). */
export function recortarCurriculo(curriculo: CurriculoLattes, itens: Item[]): CurriculoLattes {
  const escolhidos = new Set(itens.map((i) => `${i.tipo}:${i.indice}`));
  const filtrar = <T,>(lista: T[], tipo: TipoProducao) =>
    lista.filter((_, i) => escolhidos.has(`${tipo}:${i}`));
  const p = curriculo.producaoBibliografica;
  return {
    ...curriculo,
    producaoBibliografica: {
      [CHAVES.artigo]: filtrar(p.artigosPublicados, "artigo"),
      [CHAVES.livro]: filtrar(p.livrosPublicados, "livro"),
      [CHAVES.capitulo]: filtrar(p.capitulosDeLivros, "capitulo"),
      [CHAVES.evento]: filtrar(p.trabalhosEmEventos, "evento"),
    },
  };
}

/** Sem `desde` e `ate` = todo o período; itens sem ano só entram nesse caso. */
export function filtrarItens(itens: Item[], tipos: Set<TipoProducao>, desde?: number, ate?: number): Item[] {
  return itens.filter(
    (i) => tipos.has(i.tipo) &&
      ((desde === undefined && ate === undefined) ||
        (i.ano !== undefined && i.ano >= (desde ?? i.ano) && i.ano <= (ate ?? i.ano))),
  );
}

export interface Relatorio {
  semDoi: Item[];
  semAno: Item[];
  repetidos: Item[][];
}

export function relatorio(itens: Item[]): Relatorio {
  const grupos = new Map<string, Item[]>();
  for (const item of itens) {
    // Mesmo título em tipos diferentes (evento e artigo) não é tratado como repetição.
    const chave = `${item.tipo}:${normalizarTitulo(item.titulo)}`;
    grupos.set(chave, [...(grupos.get(chave) ?? []), item]);
  }
  return {
    // O XML só traz DOI dos artigos neste parser.
    semDoi: itens.filter((i) => i.tipo === "artigo" && !i.doi),
    semAno: itens.filter((i) => i.ano === undefined),
    repetidos: [...grupos.values()].filter((g) => g.length > 1),
  };
}

const TIPO_RIS: Record<TipoProducao, string> = {
  artigo: "JOUR",
  livro: "BOOK",
  capitulo: "CHAP",
  evento: "CPAPER",
};

export function gerarRis(itens: Item[]): string {
  return itens
    .map((i) =>
      [
        `TY  - ${TIPO_RIS[i.tipo]}`,
        ...i.autores.map((a) => `AU  - ${a}`),
        `TI  - ${i.titulo}`,
        i.ano ? `PY  - ${i.ano}` : "",
        i.veiculo ? `${i.tipo === "livro" ? "PB" : "T2"}  - ${i.veiculo}` : "",
        i.doi ? `DO  - ${i.doi}` : "",
        "ER  - ",
      ]
        .filter(Boolean)
        .join("\r\n"),
    )
    .join("\r\n\r\n");
}

function celula(valor: string): string {
  // Evita que planilhas interpretem o texto como fórmula.
  const seguro = /^[=+\-@\t\r]/.test(valor) ? `'${valor}` : valor;
  return `"${seguro.replace(/"/g, '""')}"`;
}

/** Separador ";" e BOM para abrir corretamente no Excel em português. */
export function gerarCsv(itens: Item[]): string {
  const nomeTipo = Object.fromEntries(TIPOS.map((t) => [t.id, t.nome]));
  const linhas = itens.map((i) =>
    [nomeTipo[i.tipo], i.titulo, String(i.ano ?? ""), i.autores.join(", "), i.veiculo ?? "", i.doi ?? ""]
      .map(celula)
      .join(";"),
  );
  return "\uFEFF" + ["Tipo;Título;Ano;Autores;Veículo;DOI", ...linhas].join("\r\n");
}
