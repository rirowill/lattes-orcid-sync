import Link from "next/link";

const LINKS = [
  { href: "/", label: "Início" },
  { href: "/upload", label: "Ferramenta" },
  { href: "/sobre", label: "Sobre" },
  { href: "/termos", label: "Termos de Uso" },
  { href: "/privacidade", label: "Política de Privacidade" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-black">
      <nav className="mx-auto flex w-full max-w-5xl flex-wrap justify-center gap-6 px-6 py-8 text-xs text-zinc-600 dark:text-zinc-400">
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href} className="hover:underline">
            {link.label}
          </Link>
        ))}
        <a href="mailto:rirowill@outlook.com" className="hover:underline">
          Contato
        </a>
      </nav>
    </footer>
  );
}
