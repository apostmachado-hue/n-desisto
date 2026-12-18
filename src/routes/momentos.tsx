import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { momentos } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/momentos")({
  head: () => ({
    meta: pageMeta("Nossos Momentos", "A linha do tempo dos pedacinhos de história que guardo com mais cuidado."),
  }),
  component: Momentos,
});

function Momentos() {
  return (
    <PageShell
      emoji="❤️"
      titulo="Nossos Momentos"
      subtitulo="Uma constelação feita dos dias que eu guardo com mais cuidado."
    >
      <ol className="relative mx-auto max-w-3xl">
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[9px] w-px bg-linear-to-b from-transparent via-primary/50 to-transparent sm:left-1/2"
        />
        {momentos.map((m, i) => (
          <li key={m.titulo} className="relative pb-12 pl-10 last:pb-0 sm:pl-0">
            <span
              aria-hidden="true"
              className="absolute top-7 left-0 size-[19px] rounded-full border border-primary/60 bg-night shadow-glow sm:left-1/2 sm:-translate-x-1/2"
            >
              <span className="absolute inset-[5px] animate-glow rounded-full bg-moon" />
            </span>
            <Reveal className={i % 2 === 0 ? "sm:w-1/2 sm:pr-12" : "sm:ml-auto sm:w-1/2 sm:pl-12"}>
              <article className="glass rounded-3xl p-6 sm:p-7">
                <p className="text-xs tracking-[0.25em] text-primary uppercase">{m.quando}</p>
                <h2 className="mt-2 text-2xl sm:text-3xl">{m.titulo}</h2>
                <p className="mt-3 text-muted-foreground">{m.texto}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
