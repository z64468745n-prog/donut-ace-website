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

## Application rules

- Use shared bakery shell and product data for the five public content routes so navigation and menu selections stay consistent.
- Keep design styling in src/styles.css with semantic tokens and shared Button variants so the brand is consistent.
- Prepare order and event inquiries in the browser with shared Zod schemas and local drafts; never submit them to a server, because the website only prepares direct-contact requests.
- Store media using asset pointers, and keep unknown business prices and contact details unconfigured rather than fabricated.

- Centralize verified contact details and structured data in src/lib/business.ts so every page and direct-contact action remains consistent.
- Keep request summaries and mailto generation in a browser-safe shared module so neither form implies automatic delivery.

- MCP server lives in src/lib/mcp/ and is public read-only over hardcoded business data; why: owner chose public access and the site has no accounts.
- Each route wraps content in <main id="main" tabIndex={-1}> as the skip-link target; why: keyboard users jump past the header.