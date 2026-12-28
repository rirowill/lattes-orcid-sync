"use client";

import { useState } from "react";
import type { CurriculoLattes } from "@/lib/lattes-parser";
import { generateBibtex } from "@/lib/bib-exporter";
import { lerBibtex } from "@/lib/orcid-bib";
import { compararProducao, type ItemComparado, type StatusSincronizacao } from "@/lib/orcid-lattes-compare";
import { listarItens, recortarCurriculo } from "@/lib/producao";
import { baixarArquivo } from "@/lib/download";
import { BOTAO, CARTAO, TEXTO, TITULO } from "./ui";

const ROTULOS: Record<StatusSincronizacao, string> = {
  apenas_lattes: "Só no Lattes",
  apenas_orcid: "Só no ORCID",
  divergente: "Com diferenças",
  duvidoso: "Conferir",
  sincronizado: "Iguais",
};

export default function ComparacaoOrcid({ curriculo }: { curriculo: CurriculoLattes }) {
  const [resultado, setResultado] = useState<ItemComparado[] | null>(null);
  const [filtro, setFiltro] = useState<StatusSincronizacao>("apenas_lattes");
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
  }

  const contar = (s: StatusSincronizacao) => resultado?.filter((r) => r.status === s).length ?? 0;
  const faltantes = resultado?.flatMap((r) => (r.status === "apenas_lattes" && r.lattes ? [r.lattes] : [])) ?? [];

  return (
    <section className={CARTAO}>
      <h2 className={TITULO}>Comparar Lattes e ORCID</h2>
      <p className={TEXTO}>
        No ORCID, na seção Works, exporte todas as publicações em BibTeX (Export all works) e envie o arquivo aqui. Ele é lido no
        seu navegador e não é enviado ao nosso servidor.
      </p>
      <label className={BOTAO}>
        Enviar .bib do ORCID
        <input type="file" accept=".bib,.txt" className="hidden" onChange={aoEnviar} />
      </label>
      {erro && <p className="text-sm text-red-600 dark:text-red-400">{erro}</p>}

      {resultado && (
        <>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(ROTULOS) as StatusSincronizacao[]).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={filtro === s}
                onClick={() => setFiltro(s)}
                className={`${BOTAO} ${filtro === s ? "bg-zinc-200 dark:bg-zinc-800" : ""}`}
              >
                {ROTULOS[s]} ({contar(s)})
              </button>
            ))}
          </div>

          {faltantes.length > 0 && (
            <button
              type="button"
              className={BOTAO}
              onClick={() =>
                baixarArquivo(generateBibtex(recortarCurriculo(curriculo, faltantes)), "faltam-no-orcid.bib")
              }
            >
              Baixar .bib só do que falta no ORCID ({faltantes.length})
            </button>
          )}

          <ul className="flex flex-col gap-2">
            {resultado
              .filter((r) => r.status === filtro)
              .map((r, i) => (
                <li key={i} className="rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
                  <p className="font-medium text-black dark:text-zinc-50">{r.lattes?.titulo ?? r.orcid?.titulo}</p>
                  <p className={TEXTO}>
                    {(r.lattes?.ano ?? r.orcid?.ano) || "sem ano"}
                    {(r.lattes?.doi ?? r.orcid?.doi) ? ` · DOI: ${r.lattes?.doi ?? r.orcid?.doi}` : ""}
                  </p>
                  {r.status === "duvidoso" && <p className={TEXTO}>Título no ORCID: {r.orcid?.titulo}</p>}
                  {r.diferencas.map((d) => (
                    <p key={d} className="text-amber-700 dark:text-amber-300">{d}</p>
                  ))}
                </li>
              ))}
          </ul>
        </>
      )}
    </section>
  );
}
