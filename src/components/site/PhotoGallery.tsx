import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog";
import { fotos } from "@/content/site";
import * as DialogPrimitive from "@radix-ui/react-dialog";

import { Reveal } from "./Reveal";

const ROTATIONS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1", "rotate-1"] as const;

/** Galeria em estilo polaroid. Cada foto abre maior ao ser clicada. */
export function PhotoGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const total = fotos.length;
  const atual = open === null ? undefined : fotos[open];

  const step = (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + total) % total));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % total));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + total) % total));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, total]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-3">
        {fotos.map((foto, i) => (
          <li key={foto.src}>
            <Reveal delay={(i % 3) * 120}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Ampliar fotografia: ${foto.alt}`}
                className={`group block w-full cursor-pointer rounded-md bg-paper p-2 pb-3 text-left shadow-[0_24px_50px_-20px_oklch(0.05_0.04_280/0.9)] transition-transform duration-500 hover:z-10 hover:scale-[1.04] hover:rotate-0 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden sm:p-3 sm:pb-4 ${ROTATIONS[i % ROTATIONS.length] ?? ""}`}
              >
                <div className="aspect-[4/5] overflow-hidden rounded-sm">
                  <img
                    src={foto.src}
                    alt={foto.alt}
                    width={960}
                    height={1200}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 line-clamp-2 min-h-[2.6em] font-script text-base leading-tight text-paper-foreground sm:text-xl">
                  {foto.legenda}
                </p>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogPortal>
          <DialogOverlay className="bg-night/90 backdrop-blur-sm" />
          <DialogPrimitive.Content className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
            <DialogTitle className="sr-only">Fotografia ampliada</DialogTitle>
            {atual ? (
              <figure className="flex max-h-full flex-col items-center">
                <img
                  key={atual.src}
                  src={atual.src}
                  alt={atual.alt}
                  width={960}
                  height={1200}
                  className="max-h-[76dvh] w-auto animate-page-in rounded-xl object-contain shadow-glow"
                />
                <DialogDescription asChild>
                  <figcaption className="mt-4 max-w-md text-center font-script text-2xl text-foreground">
                    {atual.legenda}
                  </figcaption>
                </DialogDescription>
                <p className="mt-1 text-xs text-muted-foreground">
                  {(open ?? 0) + 1} de {total}
                </p>
              </figure>
            ) : null}
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Fotografia anterior"
              className="glass absolute top-1/2 left-3 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full sm:left-8"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Próxima fotografia"
              className="glass absolute top-1/2 right-3 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full sm:right-8"
            >
              <ChevronRight className="size-5" />
            </button>
            <DialogClose
              aria-label="Fechar fotografia"
              className="glass absolute top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-full"
            >
              <X className="size-5" />
            </DialogClose>
          </DialogPrimitive.Content>
        </DialogPortal>
      </Dialog>
    </>
  );
}
