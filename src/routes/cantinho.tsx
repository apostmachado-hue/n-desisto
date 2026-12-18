import { createFileRoute, Link } from "@tanstack/react-router";

import { MemoryCards } from "@/components/site/MemoryCards";
import { PageShell } from "@/components/site/PageShell";
import { PhotoGallery } from "@/components/site/PhotoGallery";
import { Reveal } from "@/components/site/Reveal";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/cantinho")({
  head: () => ({
    meta: pageMeta("Nosso cantinho", "Lembranças, fotografias, recadinhos e uma cartinha esperando por você."),
  }),
  component: Cantinho,
});

function Cantinho() {
  return (
    <PageShell
      emoji=""
      titulo="Bem-vinda ao nosso cantinho"
      subtitulo="Fica à vontade. Tudo aqui é seu — escolha por onde começar."
      voltarPara="/"
      voltarTexto="Entrada"
    >
      <section aria-labelledby="lembrancas">
        <h2 id="lembrancas" className="sr-only">
          Portfólio de lembranças
        </h2>
        <MemoryCards />
      </section>

      <section aria-labelledby="fotos" className="mt-28">
        <Reveal className="mx-auto mb-12 max-w-xl text-center">
          <h2 id="fotos" className="text-3xl text-gradient sm:text-5xl">
            Retratos de carinho
          </h2>
          <p className="mt-4 text-muted-foreground">Toque em uma fotografia para ver de pertinho.</p>
        </Reveal>
        <PhotoGallery />
        <Reveal className="mt-14 text-center">
          <Link
            to="/carta"
            className="btn-moon inline-flex items-center gap-3 rounded-full px-8 py-3.5 font-medium"
          >
            A sua cart, abra <span aria-hidden="true">💌</span>
          </Link>
        </Reveal>
      </section>
    </PageShell>
  );
}
