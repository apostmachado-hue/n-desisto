import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { type ReactNode } from "react";

import { site } from "@/content/site";

type Props = {
  emoji: string;
  titulo: string;
  subtitulo?: string;
  children: ReactNode;
  /** Na página do cantinho o link de voltar leva à entrada. */
  voltarPara?: "/" | "/cantinho";
  voltarTexto?: string;
};

/** Moldura das páginas internas: voltar, título e rodapé. */
export function PageShell({
  emoji,
  titulo,
  subtitulo,
  children,
  voltarPara = "/cantinho",
  voltarTexto = "seu cantinho",
}: Props) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-5 pt-6 pb-28 sm:px-8">
      <header className="flex items-center justify-between gap-4">
        <Link
          to={voltarPara}
          className="group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          {voltarTexto}
        </Link>
        <span className="hidden font-script text-xl text-muted-foreground sm:block">{site.nome}</span>
      </header>

      <main className="flex-1 animate-page-in">
        <div className="mx-auto max-w-2xl pt-14 pb-12 text-center sm:pt-20">
          <div aria-hidden="true" className="text-4xl">
            {emoji}
          </div>
          <h1 className="mt-4 text-4xl leading-tight text-balance text-gradient sm:text-6xl">{titulo}</h1>
          {subtitulo ? (
            <p className="mx-auto mt-5 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">{subtitulo}</p>
          ) : null}
        </div>
        {children}
      </main>

      <footer className="mt-20 text-center font-script text-xl text-muted-foreground">{site.rodape}</footer>
    </div>
  );
}
