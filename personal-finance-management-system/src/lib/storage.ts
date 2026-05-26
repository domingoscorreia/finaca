import type { AppData } from "./types";
import { seedData } from "./seed";

const KEY = "finora:v1";

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as AppData;
  } catch {
    /* ignore */
  }
  const seed = seedData();
  saveData(seed);
  return seed;
}

export function saveData(data: AppData) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function resetData(): AppData {
  const seed = seedData();
  saveData(seed);
  return seed;
}
