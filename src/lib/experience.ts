/**
 * Years of experience, counted from the career start date (profile.careerStart), so the
 * hero figure grows by itself every anniversary. Pure — importable from any tree.
 */
export function yearsSince(startIso: string, now: Date = new Date()): number {
  const start = new Date(`${startIso}T00:00:00`);
  let years = now.getFullYear() - start.getFullYear();
  const beforeAnniversary =
    now.getMonth() < start.getMonth() || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate());
  if (beforeAnniversary) years -= 1;
  return Math.max(0, years);
}
