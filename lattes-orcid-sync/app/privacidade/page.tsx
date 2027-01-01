import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/privacidade" },
  title: "Política de Privacidade | Lattes2ORCID",
  description:
    "Como o Lattes2ORCID coleta, usa e armazena seus dados.",
};

const SECTIONS = [
  {
    title: "1. O que coletamos",
    body: "O arquivo XML do Currículo Lattes que você envia e, se você usar o formulário de erros e sugestões, a sua mensagem e o e-mail, caso decida informá-lo. O envio do XML não exige cadastro nem e-mail.",
  },
  {
    title: "2. Descarte do XML",
    body: "O XML é processado em nosso servidor apenas para extrair as informações do currículo e é descartado em seguida: não é salvo em banco de dados nem em arquivo. Para gerar PDF, DOCX e .bib, os dados extraídos são enviados novamente ao servidor, usados somente nessa geração e também não são armazenados. Na comparação com o ORCID, o arquivo .bib é lido no seu próprio navegador e não é enviado ao servidor.",
  },
  {
    title: "3. Uso do e-mail",
    body: "O e-mail informado no formulário é opcional e serve para responder à sua mensagem sobre erros ou sugestões. A mensagem e o e-mail ficam registrados. E-mails informados em versões anteriores do site podem ter sido usados para contato sobre a ferramenta, e você pode pedir a exclusão a qualquer momento.",
  },
  {
    title: "4. Cookies e publicidade",
    body: "Fornecedores terceiros, incluindo o Google, usam cookies para veicular anúncios com base em visitas anteriores do usuário a este e a outros sites. O uso de cookies de publicidade permite que o Google e seus parceiros exibam anúncios com base nessas visitas. Terceiros podem gravar e ler cookies no seu navegador, ou usar web beacons e endereços IP para coletar informações durante a veiculação de anúncios. Você pode desativar a publicidade personalizada em https://adssettings.google.com ou em https://www.aboutads.info. Saiba como o Google usa os dados em https://policies.google.com/technologies/partner-sites.",
  },
  {
    title: "5. Google Analytics e consentimento de cookies",
    body: "Usamos o Google Analytics (por meio do Google Tag Manager ou da tag do Google) para entender como o site é usado: páginas visitadas, tempo de permanência, tipo de dispositivo e navegador, e localização aproximada, obtida a partir do endereço IP. Essas medições são agregadas e usam cookies. Não enviamos ao Google o conteúdo dos seus arquivos (XML do Lattes, .bib do ORCID), nem nomes de arquivos, iD Lattes ou iD ORCID. Ao abrir o site, o consentimento para cookies de medição e de publicidade começa como negado: a tag do Google é carregada com a página, mas não grava cookies de medição nem de anúncios até que você clique em \"Aceitar\" no aviso de cookies. Antes do aceite, o Google pode receber dados técnicos básicos da visita, como o endereço IP, o navegador e a página acessada, sem identificação por cookies. Sua escolha fica salva apenas no seu navegador. Para mudar de ideia, use o link \"Gerenciar cookies\" no rodapé; para apagar os cookies já gravados, limpe os dados do site nas configurações do navegador. Você também pode instalar o complemento de desativação do Google Analytics em https://tools.google.com/dlpage/gaoptout. Saiba como o Google trata esses dados em https://policies.google.com/technologies/partner-sites.",
  },
  {
    title: "6. Compartilhamento com terceiros",
    body: "Não vendemos seus dados pessoais. Usamos o Supabase como banco de dados e a Vercel como hospedagem, que podem registrar dados técnicos de acesso, como o endereço IP. O Google recebe dados de navegação conforme descrito nas seções sobre cookies, publicidade e Google Analytics.",
  },
  {
    title: "7. Seus direitos (LGPD)",
    body: "Você pode solicitar a qualquer momento o acesso, a correção ou a exclusão dos seus dados pelo e-mail rirowill@outlook.com.",
  },
  {
    title: "8. Contato",
    body: "Dúvidas sobre esta política: rirowill@outlook.com",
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
            Última atualização: 30 de dezembro de 2026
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
