import { Heart } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { carta } from "@/content/site";

type Stage = "fechado" | "abrindo" | "lendo";

/** Envelope que se abre com um toque e revela a carta, letra por letra. */
export function Letter() {
  const [stage, setStage] = useState<Stage>("fechado");
  const [typed, setTyped] = useState(0);

  const blocos = useMemo(
    () => [carta.saudacao, ...carta.paragrafos, ...(carta.assinatura ? [carta.assinatura] : [])],
    [],
  );
  // Conta por letra visível (emojis contam como uma só).
  const letras = useMemo(() => blocos.map((b) => Array.from(b)), [blocos]);
  const total = letras.reduce((n, l) => n + l.length, 0);
  const done = typed >= total;

  useEffect(() => {
    if (stage !== "abrindo") return;
    const id = window.setTimeout(() => setStage("lendo"), 1900);
    return () => window.clearTimeout(id);
  }, [stage]);

  useEffect(() => {
    if (stage !== "lendo") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(total);
      return;
    }
    const id = window.setInterval(() => {
      setTyped((n) => {
        if (n >= total) {
          window.clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, carta.velocidade);
    return () => window.clearInterval(id);
  }, [stage, total]);

  const fechar = () => {
    setStage("fechado");
    setTyped(0);
  };

  if (stage !== "lendo") {
    return (
      <div className="flex flex-col items-center gap-10 pt-16">
        <button
          type="button"
          onClick={() => setStage("abrindo")}
          disabled={stage === "abrindo"}
          aria-label="Abrir a cartinha"
          data-open={stage === "abrindo"}
          className="envelope cursor-pointer rounded-lg transition-transform duration-500 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:cursor-default"
        >
          <span className="envelope-back" />
          <span className="envelope-letter" />
          <span className="envelope-front" />
          <span className="envelope-flap" />
          <span className="envelope-seal animate-heartbeat">
            <Heart className="size-5 fill-current" />
          </span>
        </button>
        <p className="animate-glow font-script text-2xl text-muted-foreground">
          {stage === "fechado" ? "Toque no envelope para abrir" : "Abrindo com cuidado..."}
        </p>
      </div>
    );
  }

  let restante = typed;
  return (
    <div className="mx-auto max-w-2xl animate-rise">
      <article
        aria-label="Carta para Luana"
        className="relative rounded-xl bg-paper px-6 py-10 text-paper-foreground shadow-[0_40px_80px_-30px_oklch(0.05_0.04_280/0.95)] sm:px-12 sm:py-14"
      >
        <Heart aria-hidden="true" className="absolute top-5 right-5 size-5 fill-seal text-seal opacity-70" />
        <div className="space-y-5 font-script text-2xl leading-snug sm:text-[1.75rem]">
          {letras.map((letrasDoBloco, i) => {
            const visiveis = Math.max(0, Math.min(letrasDoBloco.length, restante));
            restante -= visiveis;
            const escrevendoAqui = !done && visiveis > 0 && visiveis < letrasDoBloco.length;
            const acabouAqui = !done && visiveis === letrasDoBloco.length && restante === 0;
            const ultimo = carta.assinatura !== "" && i === letras.length - 1;
            return (
              <p key={i} className={i === 0 ? "text-3xl sm:text-4xl" : ultimo ? "pt-2 text-right" : undefined}>
                <span>{letrasDoBloco.slice(0, visiveis).join("")}</span>
                {escrevendoAqui || acabouAqui ? <span aria-hidden="true" className="caret" /> : null}
                {/* O resto já ocupa o seu lugar, invisível, para a carta não pular. */}
                <span className="opacity-0">{letrasDoBloco.slice(visiveis).join("")}</span>
              </p>
            );
          })}
        </div>
      </article>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {!done ? (
          <button
            type="button"
            onClick={() => setTyped(total)}
            className="cursor-pointer rounded-full border border-border px-5 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            Mostrar a carta inteira
          </button>
        ) : (
          <button
            type="button"
            onClick={fechar}
            className="cursor-pointer rounded-full border border-border px-5 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            Guardar a cartinha no envelope
          </button>
        )}
      </div>
    </div>
  );
}
