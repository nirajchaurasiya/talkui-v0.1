export const storageKeys = {
  visits: "talkui-visits",
  theme: "talkui-theme",
  personality: "talkui-personality",
  dialogueMode: "talkui-dialogue-mode",
  typing: "talkui-typing",
  lastSection: "talkui-last-section",
  feedback: "talkui-feedback",
  experimentStarted: "talkui-experiment-started",
  experimentTasks: "talkui-experiment-tasks",
} as const;

export function readStored<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : (JSON.parse(value) as T);
  } catch {
    return fallback;
  }
}

export function writeStored(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be disabled. The interface remains usable for this visit.
  }
}
