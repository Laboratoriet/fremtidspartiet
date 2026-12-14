# Fremtidspartiet — Veiviseren

AI chat for www.fremtidspartiet.no. Fork of Morphic (miurla/morphic), Next.js 15 + Vercel AI SDK v4, Tailwind v3, shadcn. Deploys automatically from `main` via Vercel project `fremtidspartiet`.

## Run
- `bun install` · `bun run dev` → http://localhost:3000 (bun is the package manager, see `bun.lock`)
- If the shell already exports `ANTHROPIC_API_KEY` (or another provider key), Next.js keeps the shell value and ignores `.env.local`. Start with `env -u ANTHROPIC_API_KEY bun run dev` when Reflektert reports "API key is invalid" even though the file is right.
- Chat history needs Redis. Local dev uses Homebrew Redis (`brew services start redis`) via `USE_LOCAL_REDIS=true` in `.env.local`. Set it to `false` only when you deliberately want production history from Upstash.
- Smoke-test answers per mode: `node scripts/chat-smoke.mjs` (server must be running).
- Security checks (validation, rate limits, ownership, admin gating): `node scripts/security-smoke.mjs`. Run both after touching `app/api/chat/route.ts`, `middleware.ts` or `lib/actions/chat.ts`.
- Admin area in a real browser: `ADMIN_PASSWORD=… python3 scripts/admin-ui-test.py` (login, reindex, transcript, logout). Login is limited to 10 attempts per 10 min per IP; reset locally with `redis-cli --scan --pattern 'ratelimit:admin-login:*' | xargs redis-cli del`.
- Verify UI with local Playwright (`~/.claude/tools/render-js-page.py` or a scratch script), not the Chrome MCP.

## Where things live
- `lib/prompts/veiviseren.ts` — the single source of truth for facts about Fremtidspartiet, guardrails (never Fremskrittspartiet), tone, and per-mode style. Edit facts here only.
- `lib/agents/researcher.ts` (native tool-calling models) and `lib/agents/manual-researcher.ts` (manual tool-calling) both build their system prompt from that module; they only add tool/search instructions.
- `public/config/models.json` — the three user-facing modes. Each entry carries `mode: kort | reflektert | analytisk`; the first entry is the default. `lib/config/default-models.json` is the fallback copy — keep the first three entries in sync.
- `lib/agents/generate-related-questions.ts` — the "Relatert" follow-up suggestions (Norwegian, project-aware).
- `app/manifest/page.tsx` — the manifest text. If it changes, update the facts in `lib/prompts/veiviseren.ts` too.

## Abuse protection (Priority 1, 2026-09-18)
- `middleware.ts` issues an httpOnly `fp_visitor` cookie; `getCurrentUserId()` returns the Supabase id or `anon:<visitor>`. Never fall back to the shared `anonymous` id again — the legacy `user:v2:chat:anonymous` key in Upstash is the old shared history and is no longer read.
- `lib/schema/chat-request.ts` validates the chat body (user/assistant only, size and count caps, last turn is the user's).
- `lib/rate-limit.ts` is a fixed-window limiter on the shared Redis wrapper (works with local Redis and Upstash). Limits live in `CHAT_LIMITS`.
- Chats are owned: posting to, opening, or deleting someone else's chat id fails. `/share/<id>` is the only public path.
- Server actions (`clearChats`, `deleteChat`) resolve the caller's identity themselves; never trust an id passed from the client.

## Admin view (/admin, 2026-09-18)
- Supabase lookups are off unless `ENABLE_SUPABASE_AUTH=true` (`lib/auth/supabase-enabled.ts`, 2026-12-08).
- **Supabase auth is dead**: the project behind `NEXT_PUBLIC_SUPABASE_URL` no longer exists (NXDOMAIN), so `/auth/*` login and sign-up cannot work. Don't build on `getCurrentUser()` returning a user.
- `/admin` is gated by `ADMIN_PASSWORD` + a signed httpOnly cookie (`lib/auth/admin.ts`, secret `ADMIN_SESSION_SECRET`). Both must be set in Vercel too, or the page says it's unconfigured.
- Lists every chat from the global index `chats:all` (`lib/redis/keys.ts`), maintained by `saveChat`/`deleteChat`/`clearChats`. Press «Reindekser» once after deploying to pull in older chats, including the legacy shared history (label «Gammel delt historikk»).
- `lib/actions/admin.ts` holds the server actions; every one calls `requireAdmin()` first. Transcripts render read-only via `components/admin/read-only-transcript.tsx`.
- `convertToUIMessages` now emits `parts`; before, reloaded chats (history sidebar, share links, admin) showed questions without answers.

## Public feed «Andre har spurt» (2026-09-22)
- Shows the first question of recent chats on the empty screen, questions only, never answers. Data in `lib/feed/store.ts` (`feed:entries` zset + `feed:q:<chatId>` hashes, `feed:seen` for dedupe, `feed:reviewed` so each chat is reviewed once).
- Review pipeline in `lib/feed/review.ts`, cheapest first: shape → duplicate → contact-detail regex → OpenAI moderation → gpt-4o-mini classifier (private persons, sensitive topics, junk; public figures allowed). Triggered with `after()` in `handle-stream-finish.ts` for every new chat, so it never delays the answer.
- The list is Norwegian and about society or the project (2026-12-08): the classifier (gpt-4.1-mini) returns `language`, `topic` and `readable` (understandable language, 2026-12-08) as fixed choices and `verdictProblem()` in `review.ts` enforces them in code. Don't fold them back into the yes/no prompt; that was unreliable in both directions. Admin «Sjekk forsiden på nytt» re-runs the current rules over what is already shown and takes down what fails (run it after changing the rules).
- Held for `PUBLIC_FEED_DELAY_MINUTES` (default 10) before showing; `.env.local` sets 0 so tests see results at once. `ENABLE_PUBLIC_FEED=false` hides the feed and stops reviewing.
- Notice under the input on the empty state tells users questions may be shown anonymously. Deleting a chat removes its question.
- Admin: «Fyll forsiden» reviews the newest 100 unreviewed chats (run once after deploy); the transcript page shows feed status with «Legg på forsiden» (skips review) and «Fjern fra forsiden».
- Tests: `node scripts/feed-smoke.mjs`, `ADMIN_PASSWORD=… python3 scripts/admin-feed-test.py`.

## Layout
- The chat root (`components/chat.tsx`) is `h-dvh` and only the message list scrolls. No ancestor has a fixed height (body is `min-h-screen` so `/manifest` can scroll); with `h-full` the page grew past the viewport after the first message and the header and send row scrolled away.

## Start page (2026-12-08)
- `/` is the chat first, content below: `Chat` with `frontPage` renders `components/front-page.tsx` under the empty chat and lets the page scroll (`min-h-dvh`); after the first message the chat takes the viewport (`h-dvh`) and the content is gone.
- Text lives in `lib/front-page/content.ts`. Ideas and question pills below the fold start a chat at once (ideas send `prompt`, a question with a sentence or two of context); only the chips beside the field fill it for editing. All of these texts are excluded from «Andre har spurt» (`EXAMPLE_KEYS` in `lib/feed/store.ts`).
- Look: near-monochrome, Schibsted Grotesk, theme follows the system. The only colour is the idea thumbnails: silk stills `public/images/felt-<field>.webp` (2026-12-09, rendered with the Alkemind gradient tool from the same palettes) over the `--field-*` gradients in `globals.css`, which show while the image loads.
- The app preview uses the owner's mockups of the prototype on a folding phone (2026-12-09): `components/unfold-video.tsx` plays `public/images/duo-utbrett.mp4` once each time it scrolls into view (poster = first frame; with reduced motion only the open-phone still), and `duo-naerbilde.webp` is the close-up. Both cards and «Prøv prototypen» link to https://fremtidspartietapp.vercel.app, which runs on a demo backend in the browser with real cases from the Storting and invented votes. The mockups show the case page before the two-page spread existed.
- «Spørsmål vi ikke blir ferdige med» shows six random questions from the pool in `lib/front-page/content.ts` on every load, and «Andre har spurt» eight random of the 16 newest (`app/page.tsx`). Picked on the server, so there is no flicker.

## Nora (2026-12-09)
- `app/api/nora/route.ts` answers the chat guide inside the prototype (another origin, so CORS for `fremtidspartietapp.vercel.app`). One short neutral answer per question, nothing stored, Claude Haiku 5.5, limited per IP (`NORA_LIMITS`). She reads the case from the Storting's open data (`lib/nora/storting.ts`: case facts, the proposal, the committee's recommendation with the middle cut when long; cached six hours) and has the web search tool for the rest. No voting advice. Haiku 5.5 reasons before answering and the installed SDK can't switch that off, so `maxTokens` is 6000; at 2000 long cases returned empty answers.

## Positions (2026-12-09)
- `lib/prompts/veiviseren.ts` has a section «Standpunkter prosjektet har tatt». Drug policy: positive to regulating cannabis and to decriminalisation; the line is that of Foreningen Tryggere Ruspolitikk (rusreform.no), with arguments from Apothek (apothek.no). The owner's instruction: answer in line with it as the project's own view, and name those sources only when the user asks where it comes from.
- Owner's instruction 2026-12-09: Veiviseren takes positions well beyond what is adopted, reasoned from the project's values. Section «Standpunkt» in the prompt sets three levels and the answer always says which: adopted («er positivt til»), the ideas and the ten promises («vil»), everything else derived («har ikke vedtatt noe, men ut fra verdiene peker det mot …»). No position on conscience questions, faith, or wars between other countries. Never voting advice, never praise or attacks on named parties.
- Feedback adopted 2026-12-09 («Veiviseren bør ha en ryggrad»): Veiviseren is the project's political voice, not a neutral adviser. It names who loses and what a position costs, does not soften to please the user, may challenge a user who agrees, may propose large system changes, changes its mind only for arguments, and separates uncertainty about facts from conviction about values. «Uavklart» is no longer an exit: it also takes positions on abortion, assisted dying and foreign wars (international law, civilians). Only faith is left to the individual. Still no voting advice and no praise or attacks on named parties.
- Second round of the same feedback, adopted 2026-12-09:
  - Position first («Ja. Statsoverhodet bør velges …»), never «Fremtidspartiet har ikke vedtatt noe om …». The status comes last as a marker line, `[status: vedtatt|foreslått|utledet]`, which `lib/positions/status.ts` strips and `components/answer-section.tsx` shows as a small label under the answer.
  - No obligatory objection or «prisen er …»; cost belongs in the reasoning where relevant. Sharper tone, no praise or validation.
  - The prompt carries a philosophy of eight principles in priority order (section «Filosofien, i rekkefølge»). Drafted by Claude from the manifest and the owner's early notes, to pull answers away from the model's default leanings. Not approved line by line.
  - `lib/positions/register.ts` is the position register (stance, status, reason, principles, conflicts, history). `stance` and `reason` are injected into the prompt so answers stay the same across wordings. `utledet` entries are candidates, not adopted. Add a `history` line when a stance changes.
- Philosophy and owner decisions (2026-12-09, evening): the owner replaced the eight ranked principles with eleven, grouped by function (Formål, Rettigheter og makt, Metode) and with no ranking; value conflicts are argued case by case. Full wording in `lib/prompts/veiviseren.ts`, short names in `lib/positions/principles.ts`; keep them in step. The owner also went through the review artifact: 29 register entries are now `vedtatt` in the owner's wording (history says so), among them EU (sceptical, keep EØS), the monarchy (keep for now), AI as minister (yes, in time), abortion (viability, no fixed week) and nine new topics. Do not rewrite a `vedtatt` entry without the owner. Veiviseren may now discuss, compare and criticise named parties and politicians (policy and actions, never the person) but still gives no personal voting advice. The owner's role: design the constitution, not each decision.
- Question statistics (2026-12-14): `/admin/statistikk` counts questions, chats and visitors from the stored chats (`lib/stats/questions.ts`), per day for 30 days, plus first questions that repeat. A visitor is the anonymous `fp_visitor` id. Ids in the Redis sorted set `stats:internal` are us and are left out: «Dette er meg» marks the admin's own browser, «Merk som intern» marks any visitor row. Chats from before the cookie (shared id `anonymous`) are reported separately. Scripts and curl without a cookie jar get a new visitor id per request, so test runs against production show up as many one-question visitors; mark them by hand. Vercel Web Analytics is in the layout but not enabled in the dashboard.
- Interactive elements in the chat (2026-12-09, the owner picked all four): Veiviseren ends an answer with marker lines that `lib/chat/elements.ts` parses and `components/answer-section.tsx` draws from `components/chat-elements/`: `[status: …]` (label), `[standpunkt: <register topic>]` (position card with «Er du enig?», «Utfordre dette», «Hva koster det?»), `[dilemma: A | B]` (slider), `[svar: A | B]` (quick replies). Markers, not tool calls: they work without search mode, stream, and persist with the text. Buttons are live only on the newest answer; a tap sends a normal user message. Votes: `app/api/standpunkt/route.ts` + `lib/positions/poll.ts`, one changeable vote per visitor cookie per topic, real counts shown after voting.
- Open questions and ideas from the start page are answered as thought experiments: concrete picture, a real example, where the project lands, one hard point (4–5 sentences). The owner found the old «idea, then strongest objection» answers dismissive.

## Review (2026-12-09)
- Direkte answers ran 200+ words and 20 of 24 ended with a question. The prompt now caps one question at 2–4 sentences (about 70 words), makes the closing question rare, forbids «vi» for the project, declines off-topic requests, and explains what each front-page question is really asking. Measure with a batch of questions before loosening any of it.
- The promise list is «Hvis vi stilte til valg» (owner's choice; «10 tomme løfter» is retired). Since 2026-12-09 it is ten issues voters rank highest (ISF's election study 2025: tax 25 %, health 18 %, defence and foreign policy 15 %, climate 13 %; Opinion, Kantar and Norsk medborgerpanel for the rest; no single source ranks all ten) with a promise for each. Drafted by Claude, not yet approved line by line by the owner. Its items are listed in the prompt too: change both.

## Rules
- Direkte (mode key `kort`) is the default and must stay short (2–4 sentences). Check with the smoke script after any prompt change.
- Facts about the project come only from the prompt module; the assistant must never invent people, numbers or contact details, and never name the studio behind it.
- Anthropic model ids retire; if Reflektert errors, check the model id first.

## Models (2026-12-08)

- One chat model: `claude-haiku-5-5` (first and only entry in `public/config/models.json`). The picker in the header hides itself while there is one entry; add entries to bring it back.
- Feed reviewer: `openai:gpt-4.1` (`lib/feed/review.ts`). Measured on 84 judgements: 4.1 all right, 4.1-mini 6 wrong, 5.4-mini 6 wrong. Re-measure before swapping.
- Follow-up questions: `openai:gpt-4.1-mini`. `generateObject` forces a tool call, which Claude Haiku 5.5 and Sonnet 5.5 reject (400), so structured jobs stay on OpenAI.
- GPT-6 models need the Responses API; the installed AI SDK v4 calls chat completions, so they fail with function tools until the SDK is upgraded.
- Start page has no sidebar button (`data-front-page` on the chat root hides it); it returns once a chat starts.
