export const CASE_NOTES_STORAGE_KEY = "harlequin-case-notes-v1";

export function readCaseNoteIds() {
  try {
    const stored = window.localStorage.getItem(CASE_NOTES_STORAGE_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

export function addCaseNoteId(id: string) {
  const current = readCaseNoteIds();
  if (current.includes(id)) return current;
  const next = [...current, id];
  window.localStorage.setItem(CASE_NOTES_STORAGE_KEY, JSON.stringify(next));
  return next;
}
