import { createFileRoute, Link } from "@tanstack/react-router";
import { Music, Sparkles } from "lucide-react";

import { Equalizer } from "@/components/music/Equalizer";
import { useMusic } from "@/components/music/MusicProvider";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(null, "Um cantinho de céu estrelado feito com carinho, especialmente para a Luana."),
  }),
  component: Index,
});

function Index() {
  const { isPlaying, toggle, play } = useMusic();

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center px-6 py-24 text-center">
      <p
        className="flex animate-rise items-center gap-2 text-xs tracking-[0.35em] text-muted-foreground uppercase"
        style={{ animationDelay: "0.2s" }}
      >
        <Sparkles className="size-3.5 text-moon" />
        um pedacinho de céu
        <Sparkles className="size-3.5 text-moon" />
      </p>

      <h1
        className="mt-6 animate-rise text-6xl leading-[0.95] text-balance text-gradient sm:text-8xl lg:text-9xl"
        style={{ animationDelay: "0.5s" }}
      >
        <span className="block font-script text-4xl text-foreground/90 sm:text-5xl">Para Querida</span>
        <span className="mt-2 block italic">{site.destinataria}</span>
      </h1>

      <p
        className="mt-8 max-w-xl animate-rise text-lg text-pretty text-foreground/85 sm:text-xl"
        style={{ animationDelay: "0.9s" }}
      >
        {site.fraseInicial}
      </p>

      <div className="mt-12 flex animate-rise flex-col items-center gap-6" style={{ animationDelay: "1.3s" }}>
        <Link
          to="/cantinho"
          onClick={play}
          className="btn-moon inline-flex items-center gap-3 rounded-full px-9 py-4 text-base font-medium tracking-wide focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-night focus-visible:outline-hidden sm:text-lg"
        >
          {site.botaoEntrar}
          <span aria-hidden="true">🌙</span>
        </Link>

        <button
          type="button"
          data-music-control
          onClick={toggle}
          aria-pressed={isPlaying}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
        >
          {isPlaying ? <Equalizer playing /> : <Music className="size-4" />}
          {isPlaying ? "Música tocando" : "Ativar música"}
        </button>
      </div>
    </main>
  );
}
