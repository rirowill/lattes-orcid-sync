import type { Metadata } from "next";
import PaginaTexto from "@/components/PaginaTexto";

export const metadata: Metadata = {
  title: "Termos de Uso | Lattes2ORCID",
  description: "Regras para o uso do Lattes2ORCID.",
};

const SECOES = [
  {
    title: "1. O serviço",
    body: "O Lattes2ORCID converte e compara arquivos que você mesmo envia. Ele não acessa nem altera a sua conta no Lattes ou no ORCID.",
  },
  {
    title: "2. Sem vínculo oficial",
    body: "Este site é independente e não pertence ao CNPq nem à organização ORCID.",
  },
  {
    title: "3. Conferência dos resultados",
    body: "Os arquivos, relatórios e comparações são gerados automaticamente e podem conter erros ou itens faltando. Revise tudo antes de importar no ORCID, alterar o Lattes ou anexar a um edital.",
  },
  {
    title: "4. Uso permitido",
    body: "Envie apenas o seu próprio currículo ou o de uma pessoa que tenha autorizado o envio. Não use o serviço para fins ilícitos nem para prejudicar o seu funcionamento.",
  },
  {
    title: "5. Gratuidade e apoio",
    body: "A ferramenta é oferecida gratuitamente. A contribuição via PIX é voluntária e não é condição para o uso.",
  },
  {
    title: "6. Disponibilidade e responsabilidade",
    body: "O serviço pode mudar, ficar indisponível ou ser encerrado. É oferecido sem garantia de resultado, respeitados os direitos previstos na legislação brasileira.",
  },
  {
    title: "7. Privacidade e contato",
    body: "O tratamento de dados está descrito na Política de Privacidade, em /privacidade. Contato: rirowill@outlook.com",
  },
];

export default function TermosPage() {
  return <PaginaTexto titulo="Termos de Uso" atualizado="28 de dezembro de 2026" secoes={SECOES} />;
}
