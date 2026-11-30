// Years of experience, counted from the first full-time role (profile.careerStart, "YYYY-MM")
// to today ("YYYY-MM-DD").
export function experience(start, today) {
  const [sy, sm] = start.split('-').map(Number);
  const [ty, tm] = today.split('-').map(Number);
  const months = Math.max(0, (ty - sy) * 12 + (tm - sm));
  const years = Math.floor(months / 12);
  const extra = months % 12;
  return { years, months: extra, label: extra > 0 ? `${years}+` : `${years}` };
}
