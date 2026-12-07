/** Last finished real exam, kept on this device for the home screen speedometer. */
export interface LastResult {
  score: number;
  maxScore: number;
  passed: boolean;
  at: number;
}
const KEY = 'dm_last_exam';

export function saveLastResult(r: LastResult) {
  try {
    localStorage.setItem(KEY, JSON.stringify(r));
  } catch {
    /* storage full or blocked */
  }
}

export function getLastResult(): LastResult | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const r = JSON.parse(raw) as LastResult;
    return typeof r.score === 'number' && typeof r.maxScore === 'number' ? r : null;
  } catch {
    return null;
  }
}
