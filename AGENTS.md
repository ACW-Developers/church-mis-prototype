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

## Church app architecture

- Use top-level TanStack file routes for each church admin surface, with shared UI in `src/components` and front-end-only record state in `src/lib` until durable storage is added; this keeps navigation native and makes the deferred persistence boundary explicit.
- `src/routes/__root.tsx` wraps every non-auth path in `AppShell` (sidebar + header) and renders auth paths bare; this keeps the sidebar state across navigation without a pathless layout route.
- Record modules are config-driven: add fields/columns in `src/lib/church-modules.ts` and render with `ModulePage`; a route file only wires URL search (`validateModuleSearch`) and an optional summary, so module screens stay consistent.
- Church name, admin name and currency come from `useChurchSettings` (`src/lib/church-settings.tsx`), never hard-coded in screens; settings must stay editable by the church.
- Sign-in, sign-up and reset are front-end only until the backend phase; keep the visible "Preview mode" note on auth screens until real accounts exist, so the UI never implies working accounts.
- Auth pages share one photo-backed layout with a manually specified image URL, not a JSON import; keep the CDN pointer only as asset-management metadata so the existing stored photo stays available.
