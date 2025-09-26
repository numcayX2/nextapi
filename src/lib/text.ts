export function formatDisplayName(name: string, max = 24): string {
  if (!name) return "ผู้แสดงความคิดเห็น";
  const cleaned = name
    .replace(/\s+/g, " ")
    .replace(/\p{C}/gu, "")
    .trim();
  if (!cleaned) return "ผู้แสดงความคิดเห็น";
  const words = cleaned.split(" ");
  let candidate = words.slice(0, 2).join(" ");
  if (candidate.length > max) {
    candidate = candidate.slice(0, max - 1) + "…";
  }
  return candidate;
}

