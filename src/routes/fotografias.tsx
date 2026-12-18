import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/site/PageShell";
import { PhotoGallery } from "@/components/site/PhotoGallery";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/fotografias")({
  head: () => ({
    meta: pageMeta("Nossas Fotografias", "Retratos de amor, cumplicidade e tranquilidade para olhar bem devagar."),
  }),
  component: Fotografias,
});

function Fotografias() {
  return (
    <PageShell
      emoji="📸"
      titulo="Nossas Fotografias"
      subtitulo="Cada retrato guarda um instante que eu queria que durasse para sempre. Toque para ver de pertinho."
    >
      <PhotoGallery />
    </PageShell>
  );
}
