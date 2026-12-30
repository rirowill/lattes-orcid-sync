import Menu from "./Menu";
import { ManageCookiesButton } from "./Consent";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-black">
      <Menu className="mx-auto w-full max-w-5xl justify-center gap-6 px-6 pt-8 pb-2 text-xs" />
      <div className="flex justify-center px-6 pb-8">
        <ManageCookiesButton className="text-xs text-zinc-600 hover:underline dark:text-zinc-400" />
      </div>
    </footer>
  );
}
