"use client";

import { useState } from "react";
import type { CurriculoLattes } from "@/lib/lattes-parser";
import { generateBibtex } from "@/lib/bib-exporter";
import { lerBibtex } from "@/lib/orcid-bib";
import { compararProducao, type ItemComparado, type StatusSincronizacao } from "@/lib/orcid-lattes-compare";
import { listarItens, recortarCurriculo, relatorio } from "@/lib/producao";
import { duplicatasOrcid } from "@/lib/orcid-bib";
import { baixarArquivo } from "@/lib/download";
import { BOTAO, CARTAO, TEXTO, TITULO } from "./ui";

type Quadro = "sincronizadas" | "apenas_lattes" | "apenas_orcid" | "duplicatas" | "duvidoso";

const QUADROS: { id: Quadro; nome: string; titulo: string }[] = [
  { id: "sincronizadas", nome: "Sincronizadas", titulo: "Nas duas bases" },
  { id: "apenas_lattes", nome: "Só no Lattes", titulo: "Só no Lattes: candidatos a importar no ORCID" },
  { id: "apenas_orcid", nome: "Só no ORCID", titulo: "Só no ORCID: candidatos a cadastrar no Lattes" },
  { id: "duplicatas", nome: "Possíveis duplicatas", titulo: "Possíveis duplicatas" },
  { id: "duvidoso", nome: "A conferir", titulo: "Títulos parecidos: confira se é a mesma obra" },
];

const GRUPOS: Record<StatusSincronizacao, Quadro> = {
  sincronizado: "sincronizadas",
  divergente: "sincronizadas",
  duvidoso: "duvidoso",
  apenas_lattes: "apenas_lattes",
  apenas_orcid: "apenas_orcid",
};

interface Linha {
  titulo: string;
  ano?: number;
  notas: string[];
}

export default function ComparacaoOrcid({ curriculo }: { curriculo: CurriculoLattes }) {
  const [resultado, setResultado] = useState<ItemComparado[] | null>(null);
  const [filtro, setFiltro] = useState<Quadro>("apenas_lattes");
  const [repetidasOrcid, setRepetidasOrcid] = useState<Linha[]>([]);
  const [erro, setErro] = useState<string | null>(null);

  async function aoEnviar(event: React.ChangeEvent<HTMLInputElement>) {
    const arquivo = event.target.files?.[0];
    event.target.value = "";
    if (!arquivo) return;
    const obras = lerBibtex(await arquivo.text());
    if (obras.length === 0) {
      setResultado(null);
      setErro("Não encontrei publicações nesse arquivo. Envie o .bib exportado do ORCID.");
      return;
    }
    setErro(null);
    setResultado(compararProducao(listarItens(curriculo), obras));
    setRepetidasOrcid(
      duplicatasOrcid(obras).map((g) => ({ titulo: g[0].titulo ?? "(sem título)", ano: g[0].ano, notas: [`${g.length} vezes no ORCID`] })),
    );
    setFiltro("apenas_lattes");
  }

  const faltantes = resultado?.flatMap((r) => (r.status === "apenas_lattes" && r.lattes ? [r.lattes] : [])) ?? [];
  const orcidId = /\d{4}-\d{4}-\d{4}-\d{3}[\dX]/i.exec(curriculo.dadosPessoais.orcidId ?? "")?.[0];

  const duplicatas: Linha[] = [
    ...relatorio(listarItens(curriculo)).repetidos.map((g) => ({ titulo: g[0].titulo, ano: g[0].ano, notas: [`${g.length} vezes no Lattes`] })),
    ...repetidasOrcid,
  ];

  function linhas(quadro: Quadro): Linha[] {
    if (quadro === "duplicatas") return duplicatas;
    return (resultado ?? [])
      .filter((r) => GRUPOS[r.status] === quadro)
      .map((r) => ({
        titulo: r.lattes?.titulo ?? r.orcid?.titulo ?? "(sem título)",
        ano: r.lattes?.ano ?? r.orcid?.ano,
        notas: r.status === "duvidoso" ? [`Título no ORCID: ${r.orcid?.titulo}`, ...r.diferencas] : r.diferencas,
      }))
      .sort((a, b) => (b.ano ?? 0) - (a.ano ?? 0));
  }

  // O quadro "A conferir" só aparece quando há o que conferir.
  const quadros = QUADROS.filter((q) => q.id !== "duvidoso" || linhas(q.id).length > 0);
  const aberto = QUADROS.find((q) => q.id === filtro)!;

  return (
    <section className={CARTAO}>
      <h2 className={TITULO}>Comparar com ORCID</h2>
      <p className={TEXTO}>
        Cruza o seu Lattes com o arquivo .bib exportado do ORCID. Tudo roda no seu navegador: o .bib não é enviado ao nosso
        servidor e nada é escrito no seu ORCID.
      </p>
      <ol className={`list-decimal pl-5 ${TEXTO}`}>
        <li>
          {orcidId ? (
            <a className="underline" href={`https://orcid.org/${orcidId}`} target="_blank" rel="noopener noreferrer">
              Abra o seu registro ORCID ({orcidId})
            </a>
          ) : (
            "Abra o seu registro ORCID"
          )}{" "}
          com a sua conta.
        </li>
        <li>Na seção Works, use Export all works (BibTeX) e salve o arquivo.</li>
        <li>Envie o arquivo aqui.</li>
      </ol>
      <label className={BOTAO}>
        Enviar .bib e comparar
        <input type="file" accept=".bib,.txt" className="hidden" onChange={aoEnviar} />
      </label>
      {erro && <p className="text-sm text-red-600 dark:text-red-400">{erro}</p>}

      {resultado && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quadros.map((q) => (
              <button
                key={q.id}
                type="button"
                aria-pressed={filtro === q.id}
                onClick={() => setFiltro(q.id)}
                className={`flex cursor-pointer flex-col gap-1 rounded-lg border p-4 text-left transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900 ${
                  filtro === q.id ? "border-black dark:border-zinc-50" : "border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <span className="text-2xl font-semibold text-black dark:text-zinc-50">{linhas(q.id).length}</span>
                <span className={TEXTO}>{q.nome}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <h3 className="text-sm font-medium text-black dark:text-zinc-50">
              {aberto.titulo} ({linhas(filtro).length})
            </h3>
            {filtro === "apenas_lattes" && faltantes.length > 0 && (
              <button
                type="button"
                className={BOTAO}
                onClick={() => baixarArquivo(generateBibtex(recortarCurriculo(curriculo, faltantes)), "faltam-no-orcid.bib")}
              >
                Baixar .bib só com essas ({faltantes.length})
              </button>
            )}
            {linhas(filtro).length === 0 ? (
              <p className={TEXTO}>Nada neste grupo.</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {linhas(filtro).map((l, i) => (
                  <li key={i} className={TEXTO}>
                    {l.ano ?? "s/ano"}. {l.titulo}
                    {l.notas.map((n) => (
                      <span key={n} className="block text-amber-700 dark:text-amber-300">{n}</span>
                    ))}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </section>
  );
}
