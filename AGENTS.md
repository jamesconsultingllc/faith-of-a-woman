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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

# Project architecture

- Use TanStack Start file routes with shared presentation in src/components; the root layout owns navigation and footer to keep both pages consistent.
- Keep this book site static, without app-owned storage, sign-in or forms, to honor its privacy requirements. The only analytics allowed is Cloudflare Web Analytics, which Cloudflare adds to pages; add no tracking code to the repository.
- Keep fonts and images as real files in src/assets and import them. Do not use Lovable asset pointers (`*.asset.json`, `/__l5e/` URLs): only Lovable hosting serves them, so they are missing on Cloudflare.
- src/lib/security-headers.ts owns the Content Security Policy and security headers. Add no inline styles, inline event handlers or third-party scripts, fonts or images; the policy blocks them. Its one third-party exception is the Cloudflare Web Analytics script. Repeat any change to the shared headers in public/_headers.
- Meet WCAG 2.1 AA: 4.5:1 text contrast, 44px touch targets, visible focus, no text under 14px and body text of at least 16px.
