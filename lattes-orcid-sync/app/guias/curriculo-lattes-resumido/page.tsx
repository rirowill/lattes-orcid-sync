import Link from "next/link";
import Guia from "@/components/Guia";
import { GUIAS } from "@/lib/guias";
import { metadados } from "@/lib/metadados";

const guia = GUIAS.find((g) => g.slug === "curriculo-lattes-resumido")!;

export const metadata = metadados("/guias/curriculo-lattes-resumido", `${guia.titulo} | Lattes2ORCID`, guia.descricao);

export default function Page() {
  return (
    <Guia slug="curriculo-lattes-resumido">
      <p>
        O currículo Lattes completo pode ficar longo. Quando a seleção pede uma versão curta, você pode montá-la a partir do
        arquivo XML do próprio Lattes, sem digitar tudo de novo. Antes, leia o edital: se ele exigir o currículo emitido pela
        Plataforma Lattes, envie o documento oficial, e não um resumo.
      </p>
      <h2>1. Exporte o XML</h2>
      <ol>
        <li>Acesse <a href="https://lattes.cnpq.br/">lattes.cnpq.br</a> e entre para atualizar o seu currículo.</li>
        <li>Use a opção de exportar e escolha o formato XML.</li>
        <li>Se o download vier compactado (.zip), extraia o arquivo .xml.</li>
      </ol>
      <h2>2. Gere a versão resumida</h2>
      <ol>
        <li>Envie o arquivo na <Link href="/upload">ferramenta</Link>.</li>
        <li>Escolha o período e os tipos de publicação.</li>
        <li>Em “Formato do PDF/DOCX”, marque “Executivo” e baixe o arquivo.</li>
      </ol>
      <h2>O que entra na versão resumida</h2>
      <p>
        Formação, vínculos atuais e até cinco itens mais recentes de cada tipo marcado: artigos, livros, capítulos e trabalhos
        em eventos. Outras seções do Lattes, como projetos e orientações, não são incluídas. Se o edital pedir esses itens,
        acrescente-os no DOCX.
      </p>
      <h2>Confira antes de enviar</h2>
      <ul>
        <li>O limite de páginas e o período pedidos no edital.</li>
        <li>Se os vínculos encerrados têm ano de fim no Lattes; sem ele, aparecem como atuais.</li>
        <li>Se os itens mais recentes são também os mais relevantes para a vaga.</li>
      </ul>
    </Guia>
  );
}
