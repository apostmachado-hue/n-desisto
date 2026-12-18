import { createFileRoute } from "@tanstack/react-router";

import { Letter } from "@/components/site/Letter";
import { PageShell } from "@/components/site/PageShell";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/carta")({
  head: () => ({
    meta: pageMeta("Uma Cartinha Para Você", "Um envelope fechado com palavras escritas só para a Luana."),
  }),
  component: Carta,
});

function Carta() {
  return (
    <PageShell emoji="💌" titulo="Uma Cartinha Para Você" subtitulo="Escrevi devagar, pensando em você a cada palavra.">
      <Letter />
    </PageShell>
  );
}
