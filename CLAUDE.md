# forks (forkslist.com)

Recipe swiping app. Vanilla JS (app.js, styles.css, index.html, icons.js), Supabase backend
(project dmwsylofgfocmbqvmgfe: RPCs, edge functions under supabase/functions, records of migrations
under supabase/sql), hosted on here.now.

## Rules from Andrew

- **Before any design, copy or UI change, read Andrew's live taste file (/topics/taste.md in Claude memory) if you can reach it; otherwise read TASTE.md. Say which one you used.**
  Forks exceptions: keep Inter and the "·" separator as they are (Andrew, Dec 7). Don't flag or change them.

- **Every design request runs through the `frontend-design` skill first**, then the project's
  `frontend-ux` skill. This covers new screens, flows, buttons, sheets, copy placement, animations and comps.
  - `frontend-design` is Anthropic's skill at `/mnt/skills/public/frontend-design/SKILL.md`. It may not
    show in the session's skill list, so read the file directly before designing. It supplies the
    plan, review, build and critique process, plus restraint and UI copy.
  - `frontend-ux` (`.claude/skills/frontend-ux/SKILL.md`) adds forks' own rules: hierarchy, destructive
    actions, discoverability, tokens, and the light + dark screenshot review before shipping.
- **Deploys default to production** (`python3 tools/publish.py --prod`). Use staging
  (`python3 tools/publish.py`, https://bright-jasper-8752.here.now) only when Andrew asks for staging,
  or for a feature that already lives on staging only.
- Staging-only features: none right now (Swipe with someone and "Show me anything" shipped to production
  on Nov 19). When a feature is staging-only, never ship it to production without Andrew's go, and build
  any production hotfix from what's live, without it.
- Bump the `?v=` cache-busting query on app.js / styles.css in index.html with every change.
- No em dashes in user-facing copy.
