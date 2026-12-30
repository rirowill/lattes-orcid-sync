import Image from "next/image";

const PAPERPAL_URL =
  "https://paperpal.com/?linkId=lp_726731&sourceId=will-ricardo&tenantId=paperpal";

/**
 * Card de afiliado do Paperpal. Mantém o link de parceiro identificado
 * (rel="sponsored") e a nota de divulgação logo abaixo.
 *
 * Não colocar acima da dobra nem dentro da área de upload do XML.
 */
export default function PaperpalCard({ className = "" }: { className?: string }) {
  return (
    <aside aria-label="Parceiro: Paperpal" className={`flex w-full flex-col gap-2 ${className}`}>
      <div className="flex flex-col gap-5 rounded-2xl border border-zinc-200 p-6 sm:flex-row sm:items-center sm:gap-6 dark:border-zinc-800">
        <a
          href={PAPERPAL_URL}
          target="_blank"
          rel="nofollow sponsored noopener"
          tabIndex={-1}
          aria-hidden="true"
          className="block w-full shrink-0 overflow-hidden rounded-xl bg-black sm:w-48"
        >
          <Image
            src="/paperpal-logo.png"
            alt="Logotipo do Paperpal"
            width={640}
            height={241}
            sizes="(min-width: 640px) 192px, 100vw"
            className="h-auto w-full"
          />
        </a>
        <div className="flex flex-col items-start gap-3">
          <h2 className="text-lg font-semibold text-black dark:text-zinc-50">
            Vai submeter seu próximo artigo em inglês?
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Revise a escrita acadêmica, garanta fluidez e verifique conformidade com periódicos
            internacionais antes da submissão com o Paperpal.
          </p>
          <a
            href={PAPERPAL_URL}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
          >
            Testar o Paperpal gratuitamente →
          </a>
        </div>
      </div>
      <p className="text-center text-xs text-zinc-500 dark:text-zinc-500">
        Link de parceiro: podemos receber uma comissão sem custo adicional para você.
      </p>
    </aside>
  );
}
