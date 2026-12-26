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

InteractUp content records stay in `src/data/interactUpData.ts` and interactive page areas stay in focused React section components so the supplied ecosystem remains easy to audit and update.

Keep square panel borders and semantic corporate palette tokens in `src/styles.css`; apply content corrections through shared data and preserve working tools.

Import app images from local `src/assets/` files so Vite bundles them for external static hosts, and render content images through the shared fallback component.

The InteractUp AI assistant derives every answer from `src/data/interactUpData.ts` in `src/lib/assistantKnowledge.ts` and runs fully client-side (no model calls), so answers never drift from the page content.

Serve fixed visitor downloads from `public/downloads/` and link them with same-origin download anchors so visitors can retrieve files without server logic.

Keep the slim home hero separate from HomeHighlights so community details and the live-pod anchor remain independently navigable.

Keep owner-editable WhatsApp invite and recipient settings in src/data/contact.ts so all contact links share one configuration.

Keep college content and inquiry formatting in `src/data/colleges.ts`; `/colleges` is a separate public leaf route with client-only contact actions, so chapter enquiries need no server or storage.

Use reusable IntersectionObserver reveals and counters with reduced-motion checks and cleanup; SSR content remains visible without JavaScript.

Use the shared Brand and ContactLinks components for official identity and contact destinations, so every page stays consistent.

Keep the fixed event catalogue and pure date/filter rules in `src/data/events.ts`, with browser-local status computed through the shared date hook after hydration; this keeps the Events page and home teaser consistent without server-time assumptions.

Keep Instagram reel records in `src/data/videos.ts` and render them through the shared `VideoEmbed` official-script card with an isolated embed container, so only nearby full-height embeds load, never autoplay and always retain an Instagram fallback link.

Keep Skill Arena state in its parent and force-mount compact tab panels; intercept only its anchor targets so existing scroll actions reveal hidden panels without changing other sections.

Keep optional external partner form configuration in src/data/contact.ts and preserve the WhatsApp-draft form when it is empty, so owners can switch destinations without changing the page.
