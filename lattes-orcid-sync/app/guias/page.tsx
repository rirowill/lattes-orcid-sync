import Link from "next/link";
import { GUIAS } from "@/lib/guias";
import { metadados } from "@/lib/metadados";

export const metadata = metadados(
  "/guias",
  "Guias de currículo Lattes e ORCID | Lattes2ORCID",
  "Guias sobre currículo Lattes resumido, currículo acadêmico, versão executiva e ORCID.",
);

export default function GuiasPage() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-24 sm:px-16">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">Guias de currículo Lattes e ORCID</h1>
        {GUIAS.map((g) => (
          <div key={g.slug} className="flex flex-col gap-1">
            <h2 className="text-lg font-semibold text-black dark:text-zinc-50">
              <Link href={`/guias/${g.slug}`} className="hover:underline">{g.titulo}</Link>
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{g.descricao}</p>
          </div>
        ))}
      </main>
    </div>
  );
}
