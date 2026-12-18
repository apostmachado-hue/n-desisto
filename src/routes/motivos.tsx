import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { TiltCard } from "@/components/site/TiltCard";
import { motivos } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/motivos")({
  head: () => ({
    meta: pageMeta("Pequenos Motivos Para Te Amar", "Uma lista que nunca termina: os motivos pelos quais eu amo a Luana."),
  }),
  component: Motivos,
});

function Motivos() {
  return (
    <PageShell
      emoji="✨"
      titulo="Pequenos Motivos Para Te Amar"
      subtitulo="Pequenos só no nome. Se eu fosse escrever todos, faltava céu."
    >
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {motivos.map((motivo, i) => (
          <li key={motivo}>
            <Reveal delay={(i % 3) * 100} className="h-full">
              <TiltCard className="h-full p-7">
                <span aria-hidden="true" className="font-display text-5xl text-gradient italic">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 text-lg text-pretty text-foreground/90">{motivo}</p>
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal className="mt-16 text-center">
        <p className="font-script text-3xl text-moon">...e mais um novo a cada dia.</p>
      </Reveal>
    </PageShell>
  );
}
