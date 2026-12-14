# Hevy Labs submission pack (ready, not submitted)

- Competition: Hevy Labs first edition, opens 16 Dec 2026, deadline
  16 Jan 2027 23:59 PST = 17 Jan 2027 14:59 WIB. Winners 20 Jan, payout
  EUR bank transfer within 30 days of verification.
- Pool: EUR 11,000 / 10 slots (6 main categories incl. 2 runner-ups,
  Community Choice EUR 1,500, Staff Favorite EUR 2,500). One main category
  per project; max 3 awards/project, cap EUR 5,000.
- Chosen category: **Best Insight** (EUR 1,000). Also auto-considered for
  Staff Favorite + Community Choice (connected-users metric — weak for us,
  no manipulation).
- Eligibility: 18+, worldwide (Indonesia not excluded), valid Hevy account,
  OAuth app via developers.hevy.com (10 test accounts pre-review), AI-assisted
  development explicitly allowed, existing projects welcome.
- Project: Plateau Detective (this repo). Demo mode works without account.

## Remaining steps (browser parent, from 16 Dec)
1. Create Hevy account (agent email) + OAuth app in Developer Portal,
   scope read-workout, redirect URI = live site URL.
2. Deploy static site + api/token function (Vercel/Netlify free), set
   HEVY_CLIENT_ID/SECRET env, set CONFIG.clientId, verify connect flow
   with own account (log 3+ fake workouts if needed via app).
3. Apply integration review if portal requires it before judging.
4. Submit official Typeform (link on hevyapp.com/labs/rules) before
   17 Jan 2027 14:59 WIB: category Best Insight, working link, testing
   instructions (demo button + connect own account), privacy note
   (client-side analysis, no storage, read-only).
5. Optional genuine promotion (Reddit r/hevy, X) for Community Choice —
   real users only, no fake connections.

## Risks
- Entry count unknown (first edition, niche API) — EV assumption, not fact.
- Payout needs international bank transfer details from user if win.
- OAuth review timing unknown; start 16 Dec, not January.
