import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";

export const metadata: Metadata = {
  alternates: { canonical: "/sobre" },
  title: "Sobre | Lattes2ORCID",
  description: "O que é o Lattes2ORCID, para quem serve e como trata o seu currículo.",
};

const SECOES = [
  {
    title: "Quem mantém",
    body: "O Lattes2ORCID é um projeto independente, mantido pelo responsável pelo BiblioCitare.",
  },
  {
    title: "Propósito acadêmico",
    body: "O objetivo é reduzir o retrabalho de estudantes e pesquisadores que precisam manter o Currículo Lattes e o ORCID atualizados, para que o tempo gasto digitando publicações volte para a pesquisa.",
  },
  {
    title: "Relação com o BiblioCitare",
    body: "O Lattes2ORCID faz parte do ecossistema BiblioCitare, que reúne ferramentas e conteúdos de apoio à escrita acadêmica, como o gerador de referências ABNT em bibliocitare.online e o blog em blog.bibliocitare.online.",
  },
  {
    title: "O que faz",
    body: "Gera o currículo em PDF e DOCX, exporta a produção em BibTeX, RIS e CSV, permite escolher período e tipo de publicação, mostra um relatório com gráficos e compara o Lattes com o arquivo BibTeX exportado do seu ORCID.",
  },
  {
    title: "Independência",
    body: "O Lattes2ORCID não tem vínculo com o CNPq nem com a organização ORCID. A ferramenta não pede login no Lattes nem no ORCID.",
  },
];

export default function SobrePage() {
  return <PaginaTexto titulo="Sobre o Lattes2ORCID" secoes={SECOES} />;
}
