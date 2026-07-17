import type { DialogueIntent, DialogueKind } from "@/types/dialogue";

export const intentKinds: Record<DialogueIntent, DialogueKind> = {
  "greeting-first": "system",
  "greeting-returning": "system",
  "greeting-familiar": "system",
  "navigate-home": "navigation",
  "navigate-projects": "navigation",
  "navigate-profile": "navigation",
  "navigate-notifications": "navigation",
  "open-settings": "navigation",
  "save-success": "confirmation",
  "delete-warning": "warning",
  "delete-success": "confirmation",
  "delete-cancelled": "confirmation",
  "upload-start": "action",
  "upload-success": "confirmation",
  "download-start": "action",
  "download-success": "confirmation",
  "theme-dark": "action",
  "theme-light": "action",
  login: "action",
  logout: "action",
  "feedback-success": "confirmation",
  "memory-reset": "confirmation",
  "notification-updated": "confirmation",
  "navigate-about": "navigation",
};

export const warningIntents = new Set<DialogueIntent>(["delete-warning"]);
