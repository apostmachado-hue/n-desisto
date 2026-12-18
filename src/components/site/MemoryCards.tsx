import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { cartoes } from "@/content/site";

import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

/** Os seis cartões que levam a cada parte do cantinho. */
export function MemoryCards() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cartoes.map((c, i) => (
        <li key={c.para}>
          <Reveal delay={(i % 3) * 110} className="h-full">
            <Link to={c.para} className="group block h-full rounded-3xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden">
              <TiltCard className="flex h-full flex-col p-7">
                <span
                  aria-hidden="true"
                  className="grid size-14 place-items-center rounded-2xl bg-accent text-3xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                >
                  {c.emoji}
                </span>
                <h3 className="mt-6 text-2xl leading-tight text-foreground sm:text-[1.7rem]">{c.titulo}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{c.texto}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-primary">
                  Abrir
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </TiltCard>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
