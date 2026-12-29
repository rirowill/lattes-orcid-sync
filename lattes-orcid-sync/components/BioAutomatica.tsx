"use client";

import { useState } from "react";
import type { CurriculoLattes } from "@/lib/lattes-parser";
import { gerarBio } from "@/lib/resumo";
import { BOTAO, CARTAO, TEXTO, TITULO } from "./ui";

export default function BioAutomatica({ curriculo }: { curriculo: CurriculoLattes }) {
  const [bio, setBio] = useState(() => gerarBio(curriculo));
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(bio);
      setCopiado(true);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <section className={CARTAO}>
      <h2 className={TITULO}>Bio automática</h2>
      <p className={TEXTO}>Rascunho montado com os dados do seu XML. Revise e ajuste antes de usar.</p>
      <textarea
        aria-label="Texto da bio"
        value={bio}
        onChange={(e) => {
          setBio(e.target.value);
          setCopiado(false);
        }}
        rows={7}
        className={`rounded-lg border border-zinc-200 bg-transparent p-3 dark:border-zinc-800 ${TEXTO}`}
      />
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={BOTAO} onClick={copiar}>
          {copiado ? "Copiada" : "Copiar"}
        </button>
        <span className={TEXTO}>{bio.length} caracteres</span>
      </div>
    </section>
  );
}
