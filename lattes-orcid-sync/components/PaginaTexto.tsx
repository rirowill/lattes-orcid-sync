export default function PaginaTexto({
  titulo,
  atualizado,
  secoes,
}: {
  titulo: string;
  atualizado?: string;
  secoes: { title: string; body: string }[];
}) {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-24 sm:px-16">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">{titulo}</h1>
          {atualizado && <p className="text-sm text-zinc-500">Última atualização: {atualizado}</p>}
        </div>
        <div className="flex flex-col gap-8">
          {secoes.map((secao) => (
            <div key={secao.title} className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold text-black dark:text-zinc-50">{secao.title}</h2>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{secao.body}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
