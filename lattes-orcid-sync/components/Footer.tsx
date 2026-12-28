import Menu from "./Menu";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-black">
      <Menu className="mx-auto w-full max-w-5xl justify-center gap-6 px-6 py-8 text-xs" />
    </footer>
  );
}
