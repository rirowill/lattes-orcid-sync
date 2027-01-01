import Link from "next/link";
import Guia from "@/components/Guia";
import { GUIAS } from "@/lib/guias";
import { metadados } from "@/lib/metadados";

const guia = GUIAS.find((g) => g.slug === "curriculo-academico-resumido")!;

export const metadata = metadados("/guias/curriculo-academico-resumido", `${guia.titulo} | Lattes2ORCID`, guia.descricao);

export default function Page() {
  return (
    <Guia slug="curriculo-academico-resumido">
      <p>
        Um currículo acadêmico resumido apresenta, em poucas páginas, o que importa para uma seleção específica: bolsa, vaga
        em grupo de pesquisa, evento ou parecer. Ele complementa o Currículo Lattes, não o substitui.
      </p>
      <h2>O que incluir</h2>
      <ul>
        <li>Nome, vínculo atual, e-mail profissional, link do Lattes e ORCID iD.</li>
        <li>Formação, da mais alta para a mais antiga.</li>
        <li>Atuação profissional recente.</li>
        <li>Publicações selecionadas, com DOI quando houver.</li>
        <li>Projetos, orientações ou prêmios, se tiverem relação com a seleção.</li>
      </ul>
      <h2>Modelo com dados fictícios</h2>
      <div className="rounded-2xl border border-zinc-300 p-6 text-sm dark:border-zinc-700">
        <p><strong>Nome da Pessoa (exemplo)</strong></p>
        <p>Doutoranda em Ecologia, Universidade Exemplo. Lattes: [link]. ORCID: [seu iD].</p>
        <p><strong>Formação:</strong> mestrado em Ecologia (2024); graduação em Ciências Biológicas (2021).</p>
        <p><strong>Atuação:</strong> bolsista de doutorado (2025 até hoje).</p>
        <p><strong>Publicação selecionada:</strong> SOBRENOME, N. Título do artigo. Nome da Revista, 2026. DOI: [número].</p>
      </div>
      <h2>Como ganhar tempo</h2>
      <p>
        Você pode <Link href="/guias/curriculo-lattes-resumido">gerar um rascunho a partir do XML do Lattes</Link> e ajustar o
        DOCX. Siga sempre o modelo do edital, quando houver um.
      </p>
    </Guia>
  );
}
