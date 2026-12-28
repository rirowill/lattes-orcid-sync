import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";

export const metadata: Metadata = {
  title: "Sobre | Lattes2ORCID",
  description: "O que é o Lattes2ORCID, para quem serve e como trata o seu currículo.",
};

const SECOES = [
  {
    title: "O que é",
    body: "O Lattes2ORCID é uma ferramenta gratuita para quem precisa manter o Currículo Lattes e o ORCID em dia sem digitar tudo duas vezes. Você envia o XML exportado da Plataforma Lattes e recebe arquivos prontos para usar.",
  },
  {
    title: "O que faz",
    body: "Gera o currículo em PDF e DOCX, exporta a produção em BibTeX, RIS e CSV, permite escolher período e tipo de publicação, mostra um relatório com gráficos e compara o Lattes com o arquivo BibTeX exportado do seu ORCID.",
  },
  {
    title: "Como trata o seu currículo",
    body: "A ferramenta não pede login no Lattes nem no ORCID. O XML é processado para gerar os arquivos e não fica salvo em nosso banco de dados. O arquivo do ORCID usado na comparação é lido no seu próprio navegador. Os detalhes estão na Política de Privacidade.",
  },
  {
    title: "Independência",
    body: "O Lattes2ORCID é um projeto independente, sem vínculo com o CNPq nem com a organização ORCID.",
  },
  {
    title: "Contato",
    body: "Dúvidas, erros e sugestões: rirowill@outlook.com",
  },
];

export default function SobrePage() {
  return <PaginaTexto titulo="Sobre o Lattes2ORCID" secoes={SECOES} />;
}
