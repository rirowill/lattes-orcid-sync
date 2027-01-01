import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";

export const metadata: Metadata = {
  alternates: { canonical: "/contato" },
  title: "Contato | Lattes2ORCID",
  description: "Fale com o responsável pelo Lattes2ORCID.",
};

const SECOES = [
  {
    title: "E-mail",
    body: "rirowill@outlook.com",
  },
  {
    title: "Sobre o que escrever",
    body: "Dúvidas sobre o uso da ferramenta, problemas com arquivos, sugestões e pedidos de acesso, correção ou exclusão de dados.",
  },
  {
    title: "Erros na ferramenta",
    body: "Você também pode usar o botão Reportar Erro ou Sugestão, no fim de qualquer página. Não envie CPF, senhas nem o XML completo do seu currículo.",
  },
];

export default function ContatoPage() {
  return <PaginaTexto titulo="Contato" secoes={SECOES} />;
}
