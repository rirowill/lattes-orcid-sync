import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";

export const metadata: Metadata = {
  alternates: { canonical: "/termos" },
  title: "Termos de Uso | Lattes2ORCID",
  description: "Regras para o uso do Lattes2ORCID.",
};

const SECOES = [
  {
    title: "1. O serviço",
    body: "O Lattes2ORCID converte e compara arquivos que você mesmo envia. Ele não acessa nem altera a sua conta no Lattes ou no ORCID.",
  },
  {
    title: "2. Uso gratuito",
    body: "A ferramenta é oferecida gratuitamente, sem cadastro. A contribuição via PIX é voluntária, não é condição para o uso e não dá direito a serviços adicionais.",
  },
  {
    title: "3. Formatação para editais",
    body: "Os currículos em PDF e DOCX são modelos genéricos. Não garantimos que atendam às regras de um edital, agência de fomento, programa ou instituição específica. Cabe a você conferir o edital, ajustar o documento e verificar os dados antes de enviar. Não nos responsabilizamos por indeferimento, desclassificação, perda de prazo ou outro prejuízo decorrente do uso dos arquivos sem essa conferência, respeitados os direitos previstos na legislação brasileira.",
  },
  {
    title: "4. Conferência dos resultados",
    body: "Arquivos, relatórios e comparações são gerados automaticamente e podem conter erros ou itens faltando. Revise tudo antes de importar no ORCID ou alterar o Lattes.",
  },
  {
    title: "5. Uso permitido",
    body: "Envie apenas o seu próprio currículo ou o de uma pessoa que tenha autorizado o envio. Não use o serviço para fins ilícitos nem para prejudicar o seu funcionamento.",
  },
  {
    title: "6. Sem vínculo oficial",
    body: "Este site é independente e não pertence ao CNPq nem à organização ORCID.",
  },
  {
    title: "7. Disponibilidade",
    body: "O serviço pode mudar, ficar indisponível ou ser encerrado.",
  },
  {
    title: "8. Privacidade e contato",
    body: "O tratamento de dados está descrito na Política de Privacidade, em /privacidade. Contato: rirowill@outlook.com",
  },
];

export default function TermosPage() {
  return <PaginaTexto titulo="Termos de Uso" atualizado="28 de dezembro de 2026" secoes={SECOES} />;
}
