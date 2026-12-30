"use client";

import { useState } from "react";
import type { CurriculoLattes } from "@/lib/lattes-parser";
import { filtrarItens, gerarCsv, gerarRis, listarItens, recortarCurriculo, TIPOS, type TipoProducao } from "@/lib/producao";
import { baixarArquivo } from "@/lib/download";
import BioAutomatica from "@/components/BioAutomatica";
import { RECENTES_POR_TIPO, versaoExecutiva } from "@/lib/resumo";
import AnaliseProducao from "@/components/AnaliseProducao";
import ComparacaoOrcid from "@/components/ComparacaoOrcid";
import { BOTAO, CARTAO, TEXTO, TITULO } from "@/components/ui";
import PixModal from "@/components/PixModal";
import PaperpalCard from "@/components/PaperpalCard";

export default function UploadLattesXML() {
  const [curriculo, setCurriculo] = useState<CurriculoLattes | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setLoading(true);
    setError(null);
    setCurriculo(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/lattes/parse", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Falha ao processar o arquivo.");
      }

      setCurriculo(data.curriculo as CurriculoLattes);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao processar o arquivo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
          Importar Currículo Lattes
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Exporte o XML do seu Currículo Lattes na plataforma do CNPq e envie o
          arquivo abaixo.
        </p>
        <label className="mt-2 flex w-fit cursor-pointer items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]">
          Selecionar arquivo XML
          <input
            type="file"
            accept=".xml"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      </div>

      {loading && <p className="text-sm text-zinc-600 dark:text-zinc-400">Processando…</p>}

      {error && (
        <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          {error}
        </p>
      )}

      {curriculo && <CurriculoPreview curriculo={curriculo} />}
    </div>
  );
}

function CurriculoPreview({ curriculo }: { curriculo: CurriculoLattes }) {
  const { dadosPessoais, formacaoAcademica, atuacaoProfissional, producaoBibliografica } = curriculo;
  const orcidId = dadosPessoais.orcidId;
  const [tipos, setTipos] = useState<Set<TipoProducao>>(new Set(TIPOS.map((t) => t.id)));
  const [periodo, setPeriodo] = useState<Periodo>(0);
  const [de, setDe] = useState("");
  const [ate, setAte] = useState("");
  const [executivo, setExecutivo] = useState(false);
  const personalizado = periodo === "personalizado";
  const desde = personalizado
    ? Number(de) || undefined
    : periodo
      ? new Date().getFullYear() - periodo + 1
      : undefined;
  const limite = personalizado ? Number(ate) || undefined : undefined;
  const itens = filtrarItens(listarItens(curriculo), tipos, desde, limite);
  const recorte = recortarCurriculo(curriculo, itens);

  function alternar(tipo: TipoProducao) {
    const novo = new Set(tipos);
    if (!novo.delete(tipo)) novo.add(tipo);
    setTipos(novo);
  }

  return (
    <div className="flex flex-col gap-8">
      <section className={CARTAO}>
        <h2 className={TITULO}>Exportar</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-medium text-black dark:text-zinc-50">Período</h3>
            <Opcoes
              opcoes={[[0, "Tudo"], [3, "3 anos"], [5, "5 anos"], [10, "10 anos"], ["personalizado", "Personalizado"]]}
              valor={periodo}
              aoEscolher={setPeriodo}
            />
            {personalizado && (
              <div className={`flex gap-2 ${TEXTO}`}>
                {([["De", de, setDe], ["Até", ate, setAte]] as const).map(([rotulo, valor, mudar]) => (
                  <label key={rotulo}>
                    {rotulo}{" "}
                    <input
                      type="number"
                      placeholder="ano"
                      value={valor}
                      onChange={(e) => mudar(e.target.value)}
                      className="w-24 rounded-md border border-zinc-300 bg-transparent px-2 py-1 dark:border-zinc-700"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-medium text-black dark:text-zinc-50">Formato do PDF/DOCX</h3>
            <Opcoes
              opcoes={[[false, "Completo"], [true, "Executivo"]]}
              valor={executivo}
              aoEscolher={setExecutivo}
            />
            <p className={TEXTO}>
              {executivo
                ? `Resumido: formação, vínculos atuais e até ${RECENTES_POR_TIPO} itens mais recentes de cada tipo marcado.`
                : "Todos os itens das seções lidas, conforme o período e os tipos marcados."}
            </p>
          </div>
        </div>
        <div className={`flex flex-wrap gap-4 ${TEXTO}`}>
          {TIPOS.map((t) => (
            <label key={t.id} className="flex items-center gap-1">
              <input type="checkbox" checked={tipos.has(t.id)} onChange={() => alternar(t.id)} />
              {t.nome}
            </label>
          ))}
        </div>
        <p className={TEXTO}>{itens.length} publicações selecionadas. O filtro vale para todos os formatos.</p>
        <ExportButtons curriculo={recorte} impresso={executivo ? versaoExecutiva(recorte) : recorte} orcidId={orcidId} />
        <div className="flex flex-wrap gap-3">
          <button type="button" className={BOTAO} disabled={!itens.length} onClick={() => baixarArquivo(gerarRis(itens), "producao.ris")}>
            Baixar RIS
          </button>
          <button type="button" className={BOTAO} disabled={!itens.length} onClick={() => baixarArquivo(gerarCsv(itens), "producao.csv", "text/csv;charset=utf-8")}>
            Baixar CSV
          </button>
        </div>
      </section>

      <PaperpalCard />

      <BioAutomatica curriculo={curriculo} />

      <ComparacaoOrcid curriculo={curriculo} />

      <AnaliseProducao itens={itens} />

      <Section title="Dados pessoais">
        <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          <Field label="Nome completo" value={dadosPessoais.nomeCompleto} />
          <Field label="Nome em citações" value={dadosPessoais.nomeEmCitacoesBibliograficas} />
          <Field label="Nacionalidade" value={dadosPessoais.nacionalidade} />
          <Field label="Naturalidade" value={[dadosPessoais.cidadeDeNascimento, dadosPessoais.ufNascimento].filter(Boolean).join(" - ")} />
          <Field label="ID Lattes" value={dadosPessoais.identificadorLattes} />
          <Field label="ORCID iD" value={dadosPessoais.orcidId} />
          <Field label="Última atualização" value={dadosPessoais.dataAtualizacao} />
        </dl>
        {dadosPessoais.resumoCv && (
          <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">{dadosPessoais.resumoCv}</p>
        )}
      </Section>

      <Section title={`Formação acadêmica (${formacaoAcademica.length})`}>
        {formacaoAcademica.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="flex flex-col gap-3">
            {formacaoAcademica.map((formacao, i) => (
              <li key={i} className="rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
                <p className="font-medium text-black dark:text-zinc-50">
                  {formacao.nivel} — {formacao.curso}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400">
                  {formacao.instituicao} ({formacao.anoDeInicio ?? "?"}–{formacao.anoDeConclusao ?? "atual"})
                </p>
                {formacao.tituloDoTrabalho && (
                  <p className="mt-1 text-zinc-500 dark:text-zinc-500">{formacao.tituloDoTrabalho}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title={`Atuação profissional (${atuacaoProfissional.length})`}>
        {atuacaoProfissional.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="flex flex-col gap-3">
            {atuacaoProfissional.map((atuacao, i) => (
              <li key={i} className="rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
                <p className="font-medium text-black dark:text-zinc-50">{atuacao.instituicao}</p>
                {atuacao.vinculos.map((vinculo, j) => (
                  <p key={j} className="text-zinc-600 dark:text-zinc-400">
                    {vinculo.enquadramentoFuncional ?? vinculo.tipoDeVinculo} ({vinculo.anoInicio ?? "?"}–{vinculo.anoFim ?? "atual"})
                  </p>
                ))}
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="Produção bibliográfica">
        <ProducaoList
          title={`Artigos publicados (${producaoBibliografica.artigosPublicados.length})`}
          items={producaoBibliografica.artigosPublicados.map((a) => ({
            titulo: a.titulo,
            ano: a.ano,
            detalhe: a.periodico,
          }))}
        />
        <ProducaoList
          title={`Livros publicados (${producaoBibliografica.livrosPublicados.length})`}
          items={producaoBibliografica.livrosPublicados.map((l) => ({
            titulo: l.titulo,
            ano: l.ano,
            detalhe: l.editora,
          }))}
        />
        <ProducaoList
          title={`Capítulos de livros (${producaoBibliografica.capitulosDeLivros.length})`}
          items={producaoBibliografica.capitulosDeLivros.map((c) => ({
            titulo: c.titulo,
            ano: c.ano,
            detalhe: c.tituloDoLivro,
          }))}
        />
        <ProducaoList
          title={`Trabalhos em eventos (${producaoBibliografica.trabalhosEmEventos.length})`}
          items={producaoBibliografica.trabalhosEmEventos.map((t) => ({
            titulo: t.titulo,
            ano: t.ano,
            detalhe: t.nomeDoEvento,
          }))}
        />
      </Section>
    </div>
  );
}

type Periodo = 0 | 3 | 5 | 10 | "personalizado";

function Opcoes<T extends string | number | boolean>({
  opcoes,
  valor,
  aoEscolher,
}: {
  opcoes: [T, string][];
  valor: T;
  aoEscolher: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {opcoes.map(([v, nome]) => (
        <button
          key={nome}
          type="button"
          aria-pressed={v === valor}
          onClick={() => aoEscolher(v)}
          className={`cursor-pointer rounded-md border px-3 py-1.5 text-sm font-medium ${
            v === valor
              ? "border-foreground bg-foreground text-background"
              : "border-zinc-300 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
          }`}
        >
          {nome}
        </button>
      ))}
    </div>
  );
}

type ExportFormat = "pdf" | "docx" | "bib";

const EXPORT_ROUTES: Record<ExportFormat, string> = {
  pdf: "/api/lattes/export/pdf",
  docx: "/api/lattes/export/docx",
  bib: "/api/lattes/export-bib",
};

const EXPORT_LABELS: Record<ExportFormat, { idle: string; loading: string }> = {
  pdf: { idle: "Exportar PDF", loading: "Gerando PDF…" },
  docx: { idle: "Exportar DOCX", loading: "Gerando DOCX…" },
  bib: { idle: "Baixar .bib", loading: "Gerando .bib…" },
};

function ExportButtons({
  curriculo,
  impresso,
  orcidId,
}: {
  curriculo: CurriculoLattes;
  impresso: CurriculoLattes;
  orcidId?: string;
}) {
  const [exporting, setExporting] = useState<ExportFormat | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [pixModalOpen, setPixModalOpen] = useState(false);

  async function handleExport(format: ExportFormat) {
    setExporting(format);
    setExportError(null);

    try {
      const response = await fetch(EXPORT_ROUTES[format], {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ curriculo: format === "bib" ? curriculo : impresso, orcidId }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? `Falha ao gerar o arquivo (${format}).`);
      }

      const blob = await response.blob();
      const disposition = response.headers.get("Content-Disposition") ?? "";
      const fileName = disposition.match(/filename="([^"]+)"/)?.[1] ?? `curriculo-lattes.${format}`;

      baixarArquivo(blob, fileName);

      if (format === "pdf" || format === "bib") {
        setPixModalOpen(true);
      }
    } catch (err) {
      setExportError(err instanceof Error ? err.message : `Falha ao gerar o arquivo (${format}).`);
    } finally {
      setExporting(null);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-3">
        {(Object.keys(EXPORT_ROUTES) as ExportFormat[]).map((format) => (
          <button
            key={format}
            type="button"
            onClick={() => handleExport(format)}
            disabled={exporting !== null}
            className="rounded-full border border-zinc-300 px-5 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
          >
            {exporting === format ? EXPORT_LABELS[format].loading : EXPORT_LABELS[format].idle}
          </button>
        ))}
      </div>
      {exportError && (
        <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          {exportError}
        </p>
      )}
      <PixModal open={pixModalOpen} onClose={() => setPixModalOpen(false)} />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
      <h2 className="text-lg font-semibold text-black dark:text-zinc-50">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-zinc-500 dark:text-zinc-500">{label}</dt>
      <dd className="text-black dark:text-zinc-50">{value}</dd>
    </div>
  );
}

function EmptyState() {
  return <p className="text-sm text-zinc-500 dark:text-zinc-500">Nenhum item encontrado.</p>;
}

function ProducaoList({
  title,
  items,
}: {
  title: string;
  items: { titulo?: string; ano?: number; detalhe?: string }[];
}) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{title}</h3>
      {items.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="flex flex-col gap-2">
          {items.map((item, i) => (
            <li key={i} className="rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
              <p className="font-medium text-black dark:text-zinc-50">{item.titulo}</p>
              <p className="text-zinc-600 dark:text-zinc-400">
                {item.ano ? `${item.ano} — ` : ""}
                {item.detalhe}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
