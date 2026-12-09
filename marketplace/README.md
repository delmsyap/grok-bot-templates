# Marketplace captures

Drafts extracted from public Grok Bot Marketplace pages, sorted into folders by
the marketplace category tab each bot is listed under.

```
marketplace/
  index.json                  slug -> { url, categories } from the category walk
  engineering/<slug>/         capture.json, template.draft.yaml, capture.md, page.jpg
  sales/<slug>/
  marketing/<slug>/
  design/<slug>/
  personal/<slug>/
  recruiting-people/<slug>/
  operations/<slug>/
  product/<slug>/
  featured/<slug>/            bots in the featured row but in no category tab
  from-grok-bot-team/<slug>/  bots listed only under the team tab
```

A bot listed in several tabs takes the first specific tab; the team tab is the
fallback. `capture.json` records every tab under `marketplace_categories`.
Featured-only bots have `categories: []` and `featured: true` in `index.json`.

Coverage is checked against `ListPublicGrokBotMarketplaceListings`, which is
public and returns every listing plus the featured row. The HTML tab walk alone
misses featured-only bots, so the walker merges the two.

Rules:

- Nothing here is a catalog template. Nothing here is rendered, validated,
  imported, or pushed.
- The `.draft.yaml` name is the guard. Do not rename it to `template.yaml` in
  place.
- Playbook bodies and routine instruction bodies are private to the Grok Bot
  app. The draft marks them as gaps. Do not invent them from the one-line
  marketplace description.
- There is no public path to those bodies. The `GrokBotTemplate` proto carries
  no skill or routine fields, the web page's flight payload equals its DOM,
  the marketplace has no data API, and `x.ai/bot/<shareId>` is dead. The
  recipe blob is reachable only through entitlement-gated methods. Authoring
  from the bot's own public notes (already captured in `capture.json`) is the
  designed path — that is what "Promote a draft" below asks for.
- Public data only. No login, consent, or verification bypass.
- The recipe body is entitlement-gated, not just login-gated. A signed-in free
  account gets `[unauthenticated] Grok Bot requires an Ultra subscription or a
  Premium self-serve team seat`. Metadata stays available through
  `GetPublicGrokBotTemplate`. See the `grok-marketplace-capture` skill for the
  probe results and `scripts/fetch-recipe.ts`.

## Rebuild the index

The index comes from walking every category tab with the
`grok-marketplace-capture` skill. Re-run the walk when the marketplace changes,
then overwrite `index.json`.

## Promote a draft

1. Fill every `TODO` in `template.draft.yaml` from the bot itself.
2. Author the playbook skills and the routine instruction.
3. Copy the finished file to
   `templates/<category>/<id>/template.yaml` plus any `skills/`, `routines/`,
   or `teams/` files it declares. Map the marketplace tab to a schema category
   (`operations` and `recruiting-people` to `ops`, `design` to `meta`).
4. Validate against `schema/template.schema.json`, run `npm run render`, then
   run the OpenBot import build and tests.
5. Leave this directory in place as the capture record.

## Re-capture

```sh
GROK_MARKETPLACE_CAPTURES=$PWD/marketplace \
  bun /home/delms/.agents/skills/grok-marketplace-capture/scripts/capture.ts \
  "https://grok.com/marketplace/bots/<slug>"
```

The script reads `index.json` from the output root to pick the folder and the
draft category. Without an index it writes to `<out>/<slug>` and guesses the
category from the team and maker text.
