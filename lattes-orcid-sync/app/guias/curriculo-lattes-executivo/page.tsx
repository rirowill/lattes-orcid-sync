import Link from "next/link";
import Guia from "@/components/Guia";
import { GUIAS } from "@/lib/guias";
import { metadados } from "@/lib/metadados";

const guia = GUIAS.find((g) => g.slug === "curriculo-lattes-executivo")!;

export const metadata = metadados("/guias/curriculo-lattes-executivo", `${guia.titulo} | Lattes2ORCID`, guia.descricao);

export default function Page() {
  return (
    <Guia slug="curriculo-lattes-executivo">
      <p>
        “Executivo” é o nome que a Lattes2ORCID dá à sua versão curta do currículo. Não é um formato oficial do CNPq. Se um
        edital pedir um modelo próprio, siga o modelo dele.
      </p>
      <h2>Completo ou executivo</h2>
      <ul>
        <li><strong>Completo:</strong> todos os itens das seções que a ferramenta lê, conforme o período e os tipos marcados.</li>
        <li><strong>Executivo:</strong> formação, vínculos atuais e até cinco itens mais recentes de cada tipo de publicação marcado.</li>
      </ul>
      <p>
        A versão executiva também omite nacionalidade e local de nascimento. Nenhuma das duas reproduz o Currículo Lattes
        inteiro: projetos, orientações e outras seções ficam de fora.
      </p>
      <h2>Quando usar a versão curta</h2>
      <p>
        Em uma apresentação profissional, no primeiro contato com um grupo de pesquisa ou em uma proposta que peça um
        currículo breve. Para concursos e processos que exijam comprovação de toda a produção, use o documento oficial do
        Lattes.
      </p>
      <h2>Como gerar</h2>
      <p>
        Veja o passo a passo no <Link href="/guias/curriculo-lattes-resumido">guia do currículo Lattes resumido</Link>.
      </p>
    </Guia>
  );
}
