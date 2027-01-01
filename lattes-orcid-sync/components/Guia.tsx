import Link from "next/link";
import type { ReactNode } from "react";
import { GUIAS } from "@/lib/guias";

export default function Guia({ slug, children }: { slug: string; children: ReactNode }) {
  const guia = GUIAS.find((g) => g.slug === slug)!;
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-24 sm:px-16">
        <article className="flex flex-col gap-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300 [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-black dark:[&_h2]:text-zinc-50 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:underline">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">{guia.titulo}</h1>
          {children}
        </article>
        <Link href="/upload" className="w-fit rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background">
          Enviar meu XML do Lattes
        </Link>
        <nav className="flex flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <p className="font-semibold">Outros guias</p>
          {GUIAS.filter((g) => g.slug !== slug).map((g) => (
            <Link key={g.slug} href={`/guias/${g.slug}`} className="hover:underline">
              {g.titulo}
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
