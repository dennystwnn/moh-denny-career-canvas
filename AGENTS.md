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
- Main-page text uses the scoped `useTextReveal` observer with one-shot, staggered scroll entrances and reduced-motion fallback — keeps content readable without scripts and avoids replaying animations while scrolling back.
- Section title groups use fluid script sizing, horizontal handwriting-style reveals, in-place blurred labels, and a delayed line reveal — separates title choreography from the body-text entrance.
- New app illustrations use CDN asset pointers; the favicon stays in public — keeps media lightweight and the browser tab icon directly accessible.
- Resolve illustration pointers through `assetUrl` using the verified Lovable asset-serving origin — relative asset paths are unavailable on external deployments such as Vercel.
- Portfolio content lives in `src/data/profile.ts` (sourced from the owner's LinkedIn PDF); pages only render it — keeps profile edits in one place.
- The main portfolio is one long page in `src/routes/index.tsx` with anchored sections; header/footer live in `__root.tsx`, and content routes set `head()` via `pageMeta` in `src/lib/seo.ts` — one-page navigation with consistent metadata.
- Certifications and publications render through `DocumentCard`; an empty `url` in `profile.ts` shows a "coming soon" card instead of a dead link — owner fills links by hand.

- Projects live in the `projects` array in `src/data/profile.ts` and render in the `#proyek` section; empty `url`/`repo` hide the link — owner adds projects by hand.
