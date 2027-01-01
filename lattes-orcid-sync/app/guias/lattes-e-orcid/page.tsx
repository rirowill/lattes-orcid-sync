import Link from "next/link";
import Guia from "@/components/Guia";
import { GUIAS } from "@/lib/guias";
import { metadados } from "@/lib/metadados";

const guia = GUIAS.find((g) => g.slug === "lattes-e-orcid")!;

export const metadata = metadados("/guias/lattes-e-orcid", `${guia.titulo} | Lattes2ORCID`, guia.descricao);

export default function Page() {
  return (
    <Guia slug="lattes-e-orcid">
      <p>
        O Currículo Lattes é a plataforma do CNPq usada no Brasil para registrar a trajetória acadêmica. O ORCID é um
        identificador internacional que distingue você de outras pessoas com nome parecido e reúne seus trabalhos. Um não
        substitui o outro.
      </p>
      <h2>Como informar o ORCID no Lattes</h2>
      <p>
        Na atualização do currículo, abra Dados Gerais &gt; Identificação, informe ou conecte o seu ORCID iD e publique o
        currículo. Isso liga as duas identidades, mas não copia publicações de um lado para o outro.
      </p>
      <h2>Como levar publicações do Lattes para o ORCID</h2>
      <ol>
        <li>Exporte o XML do Lattes e envie na <Link href="/upload">ferramenta</Link>.</li>
        <li>Baixe o arquivo .bib.</li>
        <li>No ORCID, vá à seção Works, clique em +Add e escolha Add BibTeX.</li>
        <li>Selecione o arquivo e revise os itens antes de salvar.</li>
      </ol>
      <h2>Como evitar duplicatas</h2>
      <p>
        Se você já tem trabalhos no ORCID, <a href="https://support.orcid.org/hc/en-us/articles/360006971453-Exporting-works-into-a-BibTeX-file">exporte-os em BibTeX</a> e
        use a comparação da ferramenta para baixar só o que falta. A ORCID recomenda, quando disponível, a
        <a href="https://support.orcid.org/hc/en-us/articles/360006973653-Importing-works-from-other-services"> importação por outros serviços</a>, que traz os dados direto da fonte.
      </p>
    </Guia>
  );
}
