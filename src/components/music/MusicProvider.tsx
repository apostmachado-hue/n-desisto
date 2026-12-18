import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { musica } from "@/content/site";

type MusicContextValue = {
  isPlaying: boolean;
  volume: number;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  setVolume: (value: number) => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

/**
 * Um único <audio> para o site inteiro. Fica na raiz, então a música
 * continua tocando (sem reiniciar) quando a Luana troca de página.
 */
export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState<number>(musica.volumeInicial);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    void audio.play().catch(() => {
      /* o navegador bloqueou: a primeira interação tenta de novo */
    });
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play();
    else audio.pause();
  }, [play]);

  const setVolume = useCallback((value: number) => {
    const next = Math.min(1, Math.max(0, value));
    setVolumeState(next);
    if (audioRef.current) audioRef.current.volume = next;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = musica.volumeInicial;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    // Começa na primeira interação (os navegadores bloqueiam o início automático).
    // Cliques nos próprios controles da música ficam por conta deles.
    const onFirstInteraction = (event: Event) => {
      removeListeners();
      const target = event.target;
      if (target instanceof Element && target.closest("[data-music-control]")) return;
      void audio.play().catch(() => {});
    };
    const removeListeners = () => {
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
    };
    window.addEventListener("pointerdown", onFirstInteraction);
    window.addEventListener("keydown", onFirstInteraction);

    void audio.play().then(removeListeners, () => {});

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      removeListeners();
    };
  }, []);

  const value = useMemo(
    () => ({ isPlaying, volume, play, pause, toggle, setVolume }),
    [isPlaying, volume, play, pause, toggle, setVolume],
  );

  return (
    <MusicContext.Provider value={value}>
      {children}
      <audio ref={audioRef} src={musica.arquivo} loop preload="none" />
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic precisa estar dentro de <MusicProvider>");
  return ctx;
}
