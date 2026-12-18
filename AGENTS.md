<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All visitor-facing copy, photo paths and the audio path live in `src/content/site.ts`; components never hard-code them. Why: the owner must swap texts, photos and music without touching components.
- Photos are plain files in `public/fotos/` and the track is `public/music/musica.mp3` (not asset pointers). Why: the owner replaces them by overwriting files with the same name.
- `StarrySky`, `MusicProvider` and `MusicPlayer` are mounted once in `src/routes/__root.tsx`; pages never create their own `<audio>` or sky. Why: music must keep playing, without restarting, across navigation.
- Each section is its own route using `PageShell` (`src/components/site/`). Why: consistent back link, title and page-in transition.
- Single night theme: tokens in `:root` of `src/styles.css`, no light/dark switch. Site language is pt-BR.
- Music controls carry `data-music-control` so the first-interaction autostart ignores clicks on them. Why: otherwise the first click on play would start and immediately pause.
