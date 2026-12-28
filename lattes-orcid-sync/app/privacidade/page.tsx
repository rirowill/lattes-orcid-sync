import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade | Lattes2ORCID",
  description:
    "Como o Lattes2ORCID coleta, usa e armazena seus dados.",
};

const SECTIONS = [
  {
    title: "1. O que coletamos",
    body: "O arquivo XML do Currículo Lattes que você envia voluntariamente e, se você usar o formulário de erros e sugestões, a sua mensagem e o email, caso decida informá-lo.",
  },
  {
    title: "2. Como usamos seus dados",
    body: "O XML é processado em nosso servidor para extrair as informações do currículo e gerar os arquivos solicitados. Mensagens e emails do formulário são usados para corrigir erros e responder a você. Na comparação com o ORCID, o arquivo .bib que você escolher é lido no seu próprio navegador e não é enviado ao nosso servidor.",
  },
  {
    title: "3. Armazenamento",
    body: "Não armazenamos o conteúdo do seu Currículo Lattes. O XML é processado apenas durante a geração dos arquivos e não fica salvo em nosso banco de dados. As mensagens enviadas pelo formulário, com o email quando informado, ficam registradas.",
  },
  {
    title: "4. Compartilhamento com terceiros",
    body: "Não vendemos seus dados pessoais nem os compartilhamos para fins de marketing. Usamos o Supabase como banco de dados e a Vercel como hospedagem.",
  },
  {
    title: "5. Seus direitos (LGPD)",
    body: "Você pode solicitar a qualquer momento a exclusão dos seus dados, entrando em contato pelo email rirowill@outlook.com.",
  },
  {
    title: "6. Contato",
    body: "Dúvidas sobre esta política: rirowill@outlook.com",
  },
  {
    title: "7. Publicidade e cookies",
    body: "Fornecedores terceiros, incluindo o Google, usam cookies para exibir anúncios com base em visitas anteriores a este e a outros sites. Os cookies de publicidade permitem que o Google e seus parceiros exibam anúncios com base nas suas visitas. Você pode desativar a publicidade personalizada em https://adssettings.google.com ou em https://www.aboutads.info.",
  },
];

export default function PrivacidadePage() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-24 sm:px-16">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Política de Privacidade
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            Última atualização: 28 de dezembro de 2026
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {SECTIONS.map((section) => (
            <div key={section.title} className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold text-black dark:text-zinc-50">
                {section.title}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
