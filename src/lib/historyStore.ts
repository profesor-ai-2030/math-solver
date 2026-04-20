import type { Category, SolverResult } from "./mathSolver";

export interface HistoryEntry {
  id: string;
  category: Category;
  input: string;
  result: SolverResult;
  timestamp: number;
}

const STORAGE_KEY = "math-solver-history";

export function getHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToHistory(entry: Omit<HistoryEntry, "id" | "timestamp">): HistoryEntry {
  const newEntry: HistoryEntry = {
    ...entry,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  };
  const history = [newEntry, ...getHistory()].slice(0, 50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  return newEntry;
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}
