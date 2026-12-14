# Plateau Detective — Hevy Labs entry (Best Insight)

**Am I stuck, tired, or just impatient?** Plateau Detective reads your Hevy
workout history and gives an honest verdict per lift — *progressing, holding,
plateau,* or *fatigued* — with the evidence (sessions since peak, 6-session
trend, distance below best), a confidence level, and one concrete
next-session decision.

## Why this fits Best Insight
- Sound, honest reasoning: every card states confidence and the method's
  limits (Epley e1RM noise above ~10 reps, invisible life stress, <8 sessions
  = medium confidence). No fake precision.
- Actionable: deload, add a back-off set, chase a rep, or add load — a
  decision, not a dashboard to admire.
- Read-only and private: OAuth `read-workout` scope only, analysis runs
  client-side, nothing is stored, no model training on user data, the app
  never writes to a Hevy account.

## Try it
- **Demo lifter** (synthetic, labelled): squat plateau, bench progressing,
  deadlift fatigued, row holding — all four verdicts on one screen.
- **Import Hevy JSON**: paste a `GET /v1/workouts` response.
- **Connect Hevy**: OAuth via developers.hevy.com app; judges can test with
  their own Hevy accounts.

## Run / deploy
Static site + one serverless token-exchange function (`api/token.js`, Vercel
style; secret stays server-side).

```bash
node --test          # 7 unit tests for the analysis core
npx serve .          # local demo/import mode
```
Deploy: set `HEVY_CLIENT_ID` / `HEVY_CLIENT_SECRET` env vars, put the public
client ID in `CONFIG.clientId` in `index.html`, register the redirect URI in
the Hevy Developer Portal (works for up to 10 accounts before review).

## Method
Best non-warmup set per session → Epley estimated 1RM → sessions since peak +
least-squares trend over the last 6 sessions + drop from peak → verdict.
Pure functions in `src/analyze.js`, unit-tested in `test/`.

Built with AI-assisted development, as Hevy Labs rules explicitly allow.
