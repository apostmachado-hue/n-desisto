import { Pause, Play, Volume1, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";

import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

import { Equalizer } from "./Equalizer";
import { useMusic } from "./MusicProvider";

/** Controle flutuante: fica no cantinho da tela em todas as páginas. */
export function MusicPlayer() {
  const { isPlaying, toggle, volume, setVolume } = useMusic();
  const [showVolume, setShowVolume] = useState(false);
  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div
      data-music-control
      className="glass fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full py-1.5 pr-3 pl-1.5 sm:right-6 sm:bottom-6"
    >
      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Pausar música" : "Tocar música"}
        className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
      >
        {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
      </button>
      <Equalizer playing={isPlaying} />
      <div
        className={cn(
          "overflow-hidden transition-[width,opacity] duration-500",
          showVolume ? "w-24 opacity-100 sm:w-28" : "w-0 opacity-0",
        )}
      >
        <Slider
          aria-label="Volume da música"
          value={[Math.round(volume * 100)]}
          max={100}
          step={1}
          tabIndex={showVolume ? 0 : -1}
          onValueChange={(v) => setVolume((v[0] ?? 0) / 100)}
          className="px-2 py-2"
        />
      </div>
      <button
        type="button"
        onClick={() => setShowVolume((s) => !s)}
        aria-label={showVolume ? "Esconder volume" : "Ajustar volume"}
        aria-expanded={showVolume}
        className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
      >
        <VolumeIcon className="size-4" />
      </button>
    </div>
  );
}
