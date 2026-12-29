// Currículo executivo e bio automática. Só reorganiza o que já está no XML:
// nada é inventado nem enviado a serviços externos.
import type { CurriculoLattes, FormacaoAcademica } from "./lattes-parser";
import { cleanLattesText, formatVinculoLabel } from "./lattes-format";
import { listarItens, TIPOS } from "./producao";

export const RECENTES_POR_TIPO = 5;

const recentes = <T extends { ano?: number }>(lista: T[]) =>
  [...lista].sort((a, b) => (b.ano ?? 0) - (a.ano ?? 0)).slice(0, RECENTES_POR_TIPO);

/** Versão curta: vínculos atuais e os itens mais recentes de cada tipo, guardando os totais. */
export function versaoExecutiva(c: CurriculoLattes): CurriculoLattes {
  const p = c.producaoBibliografica;
  return {
    ...c,
    dadosPessoais: { ...c.dadosPessoais, nacionalidade: undefined, cidadeDeNascimento: undefined, ufNascimento: undefined },
    atuacaoProfissional: c.atuacaoProfissional
      .map((a) => ({ ...a, vinculos: a.vinculos.filter((v) => !v.anoFim) }))
      .filter((a) => a.vinculos.length > 0),
    producaoBibliografica: {
      artigosPublicados: recentes(p.artigosPublicados),
      livrosPublicados: recentes(p.livrosPublicados),
      capitulosDeLivros: recentes(p.capitulosDeLivros),
      trabalhosEmEventos: recentes(p.trabalhosEmEventos),
    },
    totais: {
      artigo: p.artigosPublicados.length,
      livro: p.livrosPublicados.length,
      capitulo: p.capitulosDeLivros.length,
      evento: p.trabalhosEmEventos.length,
    },
  };
}

const NIVEIS: Record<string, string> = {
  "POS-DOUTORADO": "pós-doutorado",
  "LIVRE-DOCENCIA": "livre-docência",
  DOUTORADO: "doutorado",
  MESTRADO: "mestrado",
  ESPECIALIZACAO: "especialização",
  GRADUACAO: "graduação",
};

const NOMES_NA_BIO: Record<string, [string, string]> = {
  artigo: ["artigo em periódico", "artigos em periódicos"],
  livro: ["livro", "livros"],
  capitulo: ["capítulo de livro", "capítulos de livros"],
  evento: ["trabalho em eventos", "trabalhos em eventos"],
};

const juntar = (partes: string[]) =>
  partes.length < 2 ? (partes[0] ?? "") : `${partes.slice(0, -1).join(", ")} e ${partes[partes.length - 1]}`;

function descreverFormacao(f: FormacaoAcademica): string {
  const andamento = /ANDAMENTO/i.test(f.statusDoCurso ?? "");
  const curso = cleanLattesText(f.curso);
  const detalhes = [cleanLattesText(f.instituicao), andamento ? undefined : f.anoDeConclusao].filter(Boolean).join(", ");
  return [NIVEIS[f.nivel], andamento && "em andamento", curso && `em ${curso}`, detalhes && `(${detalhes})`]
    .filter(Boolean)
    .join(" ");
}

/** Rascunho em terceira pessoa, para a pessoa revisar. */
export function gerarBio(c: CurriculoLattes): string {
  const nome = cleanLattesText(c.dadosPessoais.nomeCompleto) ?? "A pessoa";
  const frases: string[] = [];

  const ordem = Object.keys(NIVEIS);
  const formacao = c.formacaoAcademica
    .filter((f) => !/INCOMPLETO/i.test(f.statusDoCurso ?? ""))
    .sort((a, b) => ordem.indexOf(a.nivel) - ordem.indexOf(b.nivel))
    .map(descreverFormacao);
  if (formacao.length) frases.push(`${nome} tem ${juntar(formacao)}.`);

  const atuais = c.atuacaoProfissional.flatMap((a) =>
    a.vinculos
      .filter((v) => !v.anoFim)
      .map((v) => {
        const cargo = formatVinculoLabel(v)?.toLocaleLowerCase("pt-BR");
        const local = cleanLattesText(a.instituicao);
        return [cargo, local && `(${local})`].filter(Boolean).join(" ");
      })
      .filter(Boolean),
  );
  if (atuais.length) {
    frases.push(`${formacao.length ? "Atualmente" : `${nome} atualmente`} atua como ${juntar([...new Set(atuais)])}.`);
  }

  const itens = listarItens(c);
  const contagem = TIPOS.map((t) => {
    const n = itens.filter((i) => i.tipo === t.id).length;
    return n ? `${n} ${NOMES_NA_BIO[t.id][n === 1 ? 0 : 1]}` : "";
  }).filter(Boolean);
  if (contagem.length) frases.push(`Seu currículo Lattes registra ${juntar(contagem)}.`);

  return frases.join(" ");
}
