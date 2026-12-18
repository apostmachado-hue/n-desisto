import { cn } from "@/lib/utils";

/** Barrinhas que dançam enquanto a música toca. */
export function Equalizer({ playing, className }: { playing: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex h-4 items-end gap-[3px]", playing && "eq-playing", className)}>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="eq-bar h-full w-[3px] rounded-full bg-primary" />
      ))}
    </span>
  );
}
