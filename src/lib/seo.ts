import { site } from "@/content/site";

/** Monta title/description/og de cada página. */
export function pageMeta(titulo: string | null, descricao: string) {
  const title = titulo ? `${titulo} — ${site.nome}` : site.nome;
  return [
    { title },
    { name: "description", content: descricao },
    { property: "og:title", content: title },
    { property: "og:description", content: descricao },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
