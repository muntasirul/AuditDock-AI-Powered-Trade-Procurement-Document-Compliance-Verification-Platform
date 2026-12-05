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

## Linting

The `lint` script runs ESLint, then Oxlint with the strict rule set in
`tools/oxlint/strict.ts`, which `oxlint.config.ts` loads. Run it after
changing code and fix each finding in the code: do not disable a rule, add an
ignore, or add a cast to make it pass. The set is stricter than a usual React
setup: no `as` casts, `any` or `console`; named imports, not `import * as`;
return types on exports; braces on every `if`; explicit conditions
(`value !== null`, not `value`). Some rules read types, so fix type errors
first. `oxlint.config.ts` turns off the rules the starter files and
`src/components/ui/` break as shipped: add nothing to those lists. Oxlint
skips the files Lovable Cloud and Lovable Auth generate under
`src/integrations/`. Both tools skip the Lovable Emails files
(`src/routes/lovable/email/`, `src/routes/email/unsubscribe.ts`,
`src/lib/email-templates/`), companion apps (`expo/`, `mobile/`, `desktop/`),
`.lovable/` and agent tooling folders. The script reports ESLint errors only;
formatting is a warning, which `bunx eslint .` shows and `bunx eslint --fix .`
applies. Oxlint runs only after ESLint passes. When Lovable reports a `lint`
build error, that is this script failing after your last edit. The rules
belong to this project, so change one only when the user asks for a different
standard. Only Oxlint loads `tools/oxlint/`, `@cloudflare/oxlint-config`,
`@oxlint/plugins` and `oxlint-tsgolint`, so keep them even when a tool reports
them unused.

## Project rules

- Audit data is typed fixtures in `src/lib/audit/fixtures/`; verdict, counts and exports are pure functions in `src/lib/audit/`, tested in `src/test/audit.test.ts`. Why: the UI is a mockup, so screens must never compute a verdict themselves.
- Workbench state that a link can reopen (bundle, view, finding, severity) lives in URL search params on `/workbench`; only the running animation and dropped file names are component state. Why: History and the landing page deep-link into results.
- The assistant is called only through `POST /api/chat` (`src/lib/chat/assistant.server.ts`), which rebuilds the audit context on the server from the bundle ID and streams newline-delimited JSON defined in `src/lib/chat/protocol.ts`. Why: the browser must not be able to supply its own "audit facts", and the model must never set a verdict.
- Chat UI is hand-built (`src/components/chat/`) with `react-markdown`, not AI Elements. Why: the AI Elements sources fail this project's strict lint and `exactOptionalPropertyTypes`, and ignores may not be added.
- Generated AI Gateway model types live in `src/integrations/lovable/ai-gateway` (regenerate with `bunx ai-gateway generate --model <slug> --output src/integrations/lovable/ai-gateway`). Why: that folder is the one Oxlint skips for Lovable-generated files; `src/**` is in tsconfig, so no import shim is needed.
- The PDF report is English only and uses `latinValue` for Bangla values. Why: jsPDF's built-in fonts have no Bangla glyphs and it cannot shape Bangla conjuncts.
- Doc comments on functions are `//` line comments. Why: a JSDoc block makes the lint require `@param` and `@returns`.
