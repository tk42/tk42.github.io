// Sort entries by `data.date` (YYYY-MM-DD) descending; undated entries go last.
export function sortByDateDesc<T extends { data: { date?: string } }>(entries: T[]): T[] {
  return [...entries].sort((a, b) => {
    const da = a.data.date ?? "";
    const db = b.data.date ?? "";
    if (da && !db) return -1;
    if (!da && db) return 1;
    return db.localeCompare(da);
  });
}
