import { relatorio, TIPOS, type Item } from "@/lib/producao";
import { CARTAO, TEXTO, TITULO } from "./ui";

function Lista({ titulo, itens }: { titulo: string; itens: string[] }) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer font-medium text-black dark:text-zinc-50">
        {titulo} ({itens.length})
      </summary>
      <ul className={`mt-2 list-disc pl-5 ${TEXTO}`}>
        {itens.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </details>
  );
}

function Barras({ titulo, dados }: { titulo: string; dados: [string, number][] }) {
  const maximo = Math.max(1, ...dados.map(([, n]) => n));
  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-sm font-medium text-black dark:text-zinc-50">{titulo}</h3>
      {dados.map(([nome, n]) => (
        <div key={nome} className={`flex items-center gap-2 ${TEXTO}`}>
          <span className="w-40 shrink-0">{nome}</span>
          <span className="h-3 rounded bg-blue-600 dark:bg-blue-400" style={{ width: `${(n / maximo) * 55}%` }} />
          <span>{n}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnaliseProducao({ itens }: { itens: Item[] }) {
  const { semDoi, semAno, repetidos } = relatorio(itens);
  const porAno = new Map<number, number>();
  for (const i of itens) if (i.ano) porAno.set(i.ano, (porAno.get(i.ano) ?? 0) + 1);
  const anos = [...porAno.keys()].sort((a, b) => a - b);
  // Inclui os anos sem produção para não esconder lacunas.
  const serie: [string, number][] = anos.length
    ? Array.from({ length: anos[anos.length - 1] - anos[0] + 1 }, (_, k) => [
        String(anos[0] + k),
        porAno.get(anos[0] + k) ?? 0,
      ])
    : [];

  return (
    <section className={CARTAO}>
      <h2 className={TITULO}>Relatório e gráficos</h2>
      <Lista titulo="Artigos sem DOI" itens={semDoi.map((i) => i.titulo)} />
      <Lista titulo="Itens sem ano" itens={semAno.map((i) => i.titulo)} />
      <Lista titulo="Possíveis repetições" itens={repetidos.map((g) => `${g[0].titulo} (${g.length} vezes)`)} />
      {itens.length > 0 && (
        <>
          <Barras titulo="Por tipo" dados={TIPOS.map((t) => [t.nome, itens.filter((i) => i.tipo === t.id).length])} />
          <Barras titulo="Por ano" dados={serie} />
        </>
      )}
    </section>
  );
}
