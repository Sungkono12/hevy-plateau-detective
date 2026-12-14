// Plateau Detective analysis core — pure functions, no DOM, unit-tested.
// Input: Hevy workouts[] {start_time, exercises:[{title, sets:[{weight_kg, reps, type}]}]}

export function epley(weight, reps) {
  if (!weight || !reps) return 0;
  if (reps === 1) return weight;
  return weight * (1 + reps / 30);
}

export function bestSet(sets = []) {
  let best = null;
  for (const s of sets) {
    if (s.type === "warmup") continue;
    const e = epley(s.weight_kg, s.reps);
    if (e > 0 && (!best || e > best.e1rm)) best = { weight: s.weight_kg, reps: s.reps, e1rm: e };
  }
  return best;
}

export function exerciseSeries(workouts) {
  const byTitle = new Map();
  const sorted = [...workouts].sort((a, b) => new Date(a.start_time) - new Date(b.start_time));
  for (const w of sorted) {
    for (const ex of w.exercises || []) {
      const best = bestSet(ex.sets);
      if (!best) continue;
      const volume = (ex.sets || []).filter(s => s.type !== "warmup")
        .reduce((sum, s) => sum + (s.weight_kg || 0) * (s.reps || 0), 0);
      if (!byTitle.has(ex.title)) byTitle.set(ex.title, []);
      byTitle.get(ex.title).push({ date: w.start_time, ...best, volume, sets: (ex.sets || []).length });
    }
  }
  return byTitle;
}

function slope(points) { // least squares on session index
  const n = points.length;
  if (n < 2) return 0;
  const mx = (n - 1) / 2, my = points.reduce((a, p) => a + p, 0) / n;
  let num = 0, den = 0;
  points.forEach((y, x) => { num += (x - mx) * (y - my); den += (x - mx) ** 2; });
  return den ? num / den : 0;
}

export function diagnose(series) {
  // series: [{date, e1rm, weight, reps, volume}] oldest -> newest
  const n = series.length;
  if (n < 3) return { status: "not-enough-data", sessions: n, confidence: "low",
    verdict: "Log at least 3 sessions of this lift before calling it a plateau.",
    action: "Keep the plan. Add one top set and log every rep honestly." };
  const recent = series.slice(-6);
  const pr = Math.max(...series.map(s => s.e1rm));
  const prIndex = series.findIndex(s => s.e1rm === pr);
  const sessionsSincePR = n - 1 - prIndex;
  const trendPerSession = slope(recent.map(s => s.e1rm));
  const trendPct = (trendPerSession / pr) * 100;
  const last = series[n - 1];
  const dropFromPR = ((pr - last.e1rm) / pr) * 100;
  const volTrend = slope(recent.map(s => s.volume));

  let status, verdict, action, confidence = n >= 8 ? "high" : "medium";
  if (trendPct > 0.4 && sessionsSincePR <= 2) {
    status = "progressing";
    verdict = `Still climbing: estimated 1RM is trending +${trendPct.toFixed(1)}% per session over the last ${recent.length} sessions.`;
    action = `Add the smallest jump available next time (try ${(last.weight + 2.5).toFixed(1)} kg) and keep reps in reserve at 1-2.`;
  } else if (dropFromPR > 7 && sessionsSincePR >= 3) {
    status = "fatigued";
    verdict = `Down ${dropFromPR.toFixed(1)}% from your best estimated 1RM, ${sessionsSincePR} sessions since that peak. That pattern reads as fatigue, not lost strength.`;
    action = "Deload one week: 60% of top weight, half the sets, then retest. Sleep and food decide more than willpower here.";
  } else if (Math.abs(trendPct) <= 0.4 && sessionsSincePR >= 4) {
    status = "plateau";
    verdict = `Flat for ${sessionsSincePR} sessions since your peak (trend ${trendPct >= 0 ? "+" : ""}${trendPct.toFixed(2)}%/session). This is a real plateau, not a bad day.`;
    action = volTrend <= 0
      ? "Volume is flat too. Add one back-off set at 85% for 3 weeks, or swap in a close variation for a block."
      : "Volume rose but strength did not. Cut junk sets, keep 2 hard top sets, and push one rep before adding load.";
  } else {
    status = "holding";
    verdict = `Holding near your best (${dropFromPR.toFixed(1)}% below peak, ${sessionsSincePR} sessions since it). No alarm yet.`;
    action = "Repeat the top set and chase one extra rep before adding weight.";
  }
  return { status, sessions: n, sessionsSincePR, trendPct, dropFromPR, pr, last, verdict, action, confidence };
}

export function analyze(workouts) {
  const byTitle = exerciseSeries(workouts);
  return [...byTitle.entries()]
    .map(([title, series]) => ({ title, series, diagnosis: diagnose(series) }))
    .sort((a, b) => b.series.length - a.series.length);
}
