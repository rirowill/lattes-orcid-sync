import Link from "next/link";

const LINKS = [
  { href: "/", label: "Início" },
  { href: "/upload", label: "Ferramenta" },
  { href: "/sobre", label: "Sobre" },
  { href: "/termos", label: "Termos de Uso" },
  { href: "/privacidade", label: "Política de Privacidade" },
];

/** Mesmo menu no topo e no rodapé. */
export default function Menu({ className }: { className: string }) {
  return (
    <nav className={`flex flex-wrap text-zinc-600 dark:text-zinc-400 ${className}`}>
      {LINKS.map((link) => (
        <Link key={link.href} href={link.href} className="hover:underline">
          {link.label}
        </Link>
      ))}
      <a href="mailto:rirowill@outlook.com" className="hover:underline">
        Contato
      </a>
    </nav>
  );
}
