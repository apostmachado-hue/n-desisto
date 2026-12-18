import { createFileRoute } from "@tanstack/react-router";
import { Pause, Play, Volume2 } from "lucide-react";

import { Equalizer } from "@/components/music/Equalizer";
import { useMusic } from "@/components/music/MusicProvider";
import { PageShell } from "@/components/site/PageShell";
import { Slider } from "@/components/ui/slider";
import { musica } from "@/content/site";
import { cn } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/musica")({
  head: () => ({
    meta: pageMeta("Nossa Música", "A trilha sonora deste pedacinho de céu feito para a Luana."),
  }),
  component: Musica,
});

function Musica() {
  const { isPlaying, toggle, volume, setVolume } = useMusic();

  return (
    <PageShell emoji="🎵" titulo={musica.titulo} subtitulo={musica.descricao}>
      <div data-music-control className="glass mx-auto flex max-w-md flex-col items-center rounded-[2rem] px-8 py-12">
        {/* Disco que gira enquanto a música toca */}
        <div className="relative grid size-56 place-items-center sm:size-64">
          <div aria-hidden="true" className={cn("absolute inset-0 rounded-full shadow-glow transition-opacity duration-700", isPlaying ? "opacity-100" : "opacity-30")} />
          <div
            aria-hidden="true"
            className="size-full animate-spin-slow rounded-full border border-border bg-[repeating-radial-gradient(circle,var(--night)_0_3px,var(--card)_3px_6px)]"
            style={{ animationPlayState: isPlaying ? "running" : "paused" }}
          >
            <div className="absolute inset-[32%] grid place-items-center rounded-full bg-linear-to-br from-primary to-accent text-3xl">
              🌙
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
          <Equalizer playing={isPlaying} />
          <span aria-live="polite">{isPlaying ? "Tocando baixinho para você" : "Em silêncio por enquanto"}</span>
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? "Pausar a nossa música" : "Tocar a nossa música"}
          className="btn-moon mt-7 grid size-16 cursor-pointer place-items-center rounded-full"
        >
          {isPlaying ? <Pause className="size-6" /> : <Play className="size-6 translate-x-0.5" />}
        </button>

        <div className="mt-8 flex w-full items-center gap-4">
          <Volume2 aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <Slider
            aria-label="Volume"
            value={[Math.round(volume * 100)]}
            max={100}
            step={1}
            onValueChange={(v) => setVolume((v[0] ?? 0) / 100)}
          />
          <span className="w-10 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
            {Math.round(volume * 100)}%
          </span>
        </div>
      </div>
    </PageShell>
  );
}
