export type Personality = "friendly" | "professional" | "sci-fi" | "minimal";
export type DialogueMode = "full" | "minimal" | "silent";
export type DialogueKind =
  | "navigation"
  | "action"
  | "confirmation"
  | "warning"
  | "error"
  | "system";
export type DialoguePriority = "normal" | "high";

export type DialogueIntent =
  | "greeting-first"
  | "greeting-returning"
  | "greeting-familiar"
  | "navigate-home"
  | "navigate-projects"
  | "navigate-profile"
  | "navigate-notifications"
  | "open-settings"
  | "navigate-about"
  | "save-success"
  | "delete-warning"
  | "delete-success"
  | "delete-cancelled"
  | "upload-start"
  | "upload-success"
  | "download-start"
  | "download-success"
  | "theme-dark"
  | "theme-light"
  | "login"
  | "logout"
  | "feedback-success"
  | "memory-reset"
  | "notification-updated";

export interface DialogueRequest {
  id: string;
  text: string;
  intent?: DialogueIntent;
  kind: DialogueKind;
  priority: DialoguePriority;
  duration: number;
}

export interface TalkContextValue {
  currentMessage: DialogueRequest | null;
  displayedText: string;
  isTyping: boolean;
  speak: (intent: DialogueIntent) => void;
  speakText: (message: string, kind?: DialogueKind) => void;
  clearDialogue: () => void;
  personality: Personality;
  setPersonality: (personality: Personality) => void;
  dialogueMode: DialogueMode;
  setDialogueMode: (mode: DialogueMode) => void;
  typingEnabled: boolean;
  setTypingEnabled: (enabled: boolean) => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  recentMessages: DialogueRequest[];
  resetMemory: () => void;
}
