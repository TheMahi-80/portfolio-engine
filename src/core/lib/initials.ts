/** "Dr. Ayesha Rahman" → "AR" (titles like Dr./Prof. are skipped). */
export function initials(name: string): string {
  const words = name
    .replace(/\b(dr|prof|professor|mr|mrs|ms|md)\b\.?/gi, "")
    .split(/\s+/)
    .filter(Boolean);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? (words[words.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}
