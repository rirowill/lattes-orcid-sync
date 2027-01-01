import type { Metadata } from "next";

/** Título, descrição, URL canônica e Open Graph de uma página. */
export function metadados(caminho: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: caminho },
    openGraph: {
      title,
      description,
      url: caminho,
      images: [{ url: "/og-image.png", width: 1200, height: 655 }],
    },
  };
}
