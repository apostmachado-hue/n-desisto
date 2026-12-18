import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { useState } from "react";

import { PageShell } from "@/components/site/PageShell";
import { saudade } from "@/content/site";
import { cn } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/saudade")({
  head: () => ({
    meta: pageMeta("Quando a Saudade Bater", "Recadinhos guardados dentro de estrelas, para os dias de saudade."),
  }),
  component: Saudade,
});

function Saudade() {
  const [escolhida, setEscolhida] = useState<number | null>(null);
  const [abertas, setAbertas] = useState<number[]>([]);
  const recado = escolhida === null ? undefined : saudade.recados[escolhida];

  const escolher = (i: number) => {
    setEscolhida(i);
    setAbertas((a) => (a.includes(i) ? a : [...a, i]));
  };

  return (
    <PageShell emoji="🌙" titulo="Quando a Saudade Bater" subtitulo={saudade.intro}>
      <div className="mx-auto max-w-2xl">
        <ul className="grid grid-cols-4 gap-3 sm:gap-6">
          {saudade.recados.map((_, i) => {
            const ativa = escolhida === i;
            const jaAberta = abertas.includes(i);
            return (
              <li key={i} className="grid place-items-center">
                <button
                  type="button"
                  onClick={() => escolher(i)}
                  aria-label={`Estrelinha ${i + 1}`}
                  aria-pressed={ativa}
                  style={{ animationDelay: `${i * -1.1}s` }}
                  className={cn(
                    "grid size-16 animate-float cursor-pointer place-items-center rounded-full border transition-all duration-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden sm:size-20",
                    ativa
                      ? "scale-110 border-moon/70 bg-accent shadow-glow"
                      : "border-border bg-card/40 hover:scale-110 hover:border-primary/50",
                  )}
                >
                  <Star
                    className={cn(
                      "size-7 transition-colors duration-500 sm:size-9",
                      ativa ? "fill-moon text-moon" : jaAberta ? "fill-primary/40 text-primary" : "text-moon",
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div aria-live="polite" className="mt-12 min-h-48">
          {recado ? (
            <blockquote key={escolhida} className="glass animate-page-in rounded-3xl px-7 py-10 text-center sm:px-12">
              <p className="font-script text-3xl leading-snug text-pretty text-foreground sm:text-4xl">{recado}</p>
              <footer className="mt-5 text-xs tracking-[0.3em] text-primary uppercase">com saudade também</footer>
            </blockquote>
          ) : (
            <p className="animate-glow pt-10 text-center font-script text-2xl text-muted-foreground">
              Qual estrela você escolhe?
            </p>
          )}
        </div>
      </div>
    </PageShell>
  );
}
