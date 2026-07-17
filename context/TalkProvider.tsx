"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createDialogue } from "@/lib/dialogue/engine";
import { intentKinds } from "@/lib/dialogue/intents";
import { readStored, storageKeys, writeStored } from "@/lib/storage";
import type {
  DialogueIntent,
  DialogueKind,
  DialogueRequest,
  DialogueMode,
  Personality,
  TalkContextValue,
} from "@/types/dialogue";

export const TalkContext = createContext<TalkContextValue | null>(null);

function canSpeak(mode: DialogueMode, kind: DialogueKind) {
  if (mode === "silent") return false;
  if (mode === "full") return true;
  return kind === "confirmation" || kind === "warning" || kind === "error";
}

export function TalkProvider({ children }: { children: React.ReactNode }) {
  const [personality, setPersonalityState] = useState<Personality>("friendly");
  const [dialogueMode, setDialogueModeState] = useState<DialogueMode>("full");
  const [typingEnabled, setTypingEnabledState] = useState(true);
  const [theme, setThemeState] = useState<"light" | "dark">("light");
  const [currentMessage, setCurrentMessage] = useState<DialogueRequest | null>(
    null,
  );
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [recentMessages, setRecentMessages] = useState<DialogueRequest[]>([]);
  const [queueTick, setQueueTick] = useState(0);
  const queue = useRef<DialogueRequest[]>([]);
  const initialized = useRef(false);

  const enqueue = useCallback((request: DialogueRequest) => {
    if (request.priority === "high") {
      queue.current.unshift(request);

      setCurrentMessage((message) =>
        message?.priority === "high" ? message : null,
      );
    } else if (request.kind === "navigation") {
      // Remove navigation messages that are no longer relevant.
      queue.current = queue.current.filter(
        (message) => message.kind !== "navigation",
      );

      // The newest navigation message goes first.
      queue.current.unshift(request);

      // Interrupt the current normal message.
      // Never interrupt warnings or errors.
      setCurrentMessage((message) =>
        message?.priority === "high" ? message : null,
      );
    } else {
      queue.current.push(request);
    }

    setQueueTick((tick) => tick + 1);
  }, []);

  const speak = useCallback(
    (intent: DialogueIntent) => {
      const kind = intentKinds[intent];
      if (!canSpeak(dialogueMode, kind)) return;
      enqueue(createDialogue(intent, personality));
    },
    [dialogueMode, enqueue, personality],
  );

  const speakText = useCallback(
    (text: string, kind: DialogueKind = "system") => {
      if (!canSpeak(dialogueMode, kind)) return;
      const highPriority = kind === "warning" || kind === "error";
      enqueue({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        text,
        kind,
        priority: highPriority ? "high" : "normal",
        duration: highPriority ? 6500 : Math.max(2800, text.length * 48),
      });
    },
    [dialogueMode, enqueue],
  );

  const clearDialogue = useCallback(() => {
    queue.current = [];
    setCurrentMessage(null);
    setDisplayedText("");
    setIsTyping(false);
  }, []);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const savedPersonality = readStored<Personality>(
      storageKeys.personality,
      "friendly",
    );
    const savedMode = readStored<DialogueMode>(
      storageKeys.dialogueMode,
      "full",
    );
    const savedTyping = readStored(storageKeys.typing, true);
    const savedTheme = readStored<"light" | "dark">(
      storageKeys.theme,
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light",
    );
    const previousVisits = readStored(storageKeys.visits, 0);

    setPersonalityState(savedPersonality);
    setDialogueModeState(savedMode);
    setTypingEnabledState(savedTyping);
    setThemeState(savedTheme);
    document.documentElement.dataset.theme = savedTheme;
    writeStored(storageKeys.visits, previousVisits + 1);

    if (savedMode !== "full") return;
    const greeting =
      previousVisits === 0
        ? "greeting-first"
        : previousVisits < 3
          ? "greeting-returning"
          : "greeting-familiar";
    const timer = window.setTimeout(
      () => enqueue(createDialogue(greeting, savedPersonality)),
      0,
    );
    return () => window.clearTimeout(timer);
  }, [enqueue]);

  useEffect(() => {
    if (currentMessage || queue.current.length === 0) return;
    const next = queue.current.shift() ?? null;
    if (!next) return;
    setCurrentMessage(next);
    setDisplayedText(typingEnabled ? "" : next.text);
    setIsTyping(typingEnabled);
    setRecentMessages((messages) => [next, ...messages].slice(0, 8));
  }, [currentMessage, queueTick, typingEnabled]);

  useEffect(() => {
    if (!currentMessage) return;

    if (!typingEnabled) {
      const timeout = window.setTimeout(
        () => setCurrentMessage(null),
        currentMessage.duration,
      );
      return () => window.clearTimeout(timeout);
    }

    let index = 0;
    const typingInterval = window.setInterval(() => {
      index += 1;
      setDisplayedText(currentMessage.text.slice(0, index));
      if (index >= currentMessage.text.length) {
        window.clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 7);

    const dismissTimeout = window.setTimeout(
      () => setCurrentMessage(null),
      currentMessage.duration + currentMessage.text.length * 14,
    );

    return () => {
      window.clearInterval(typingInterval);
      window.clearTimeout(dismissTimeout);
    };
  }, [currentMessage, typingEnabled]);

  const setPersonality = useCallback((value: Personality) => {
    setPersonalityState(value);
    writeStored(storageKeys.personality, value);
  }, []);

  const setDialogueMode = useCallback(
    (value: DialogueMode) => {
      setDialogueModeState(value);
      writeStored(storageKeys.dialogueMode, value);
      if (value === "silent") {
        clearDialogue();
      } else {
        enqueue({
          id: `${Date.now()}-dialogue-mode`,
          text:
            value === "full"
              ? "Full dialogue is now active."
              : "Minimal dialogue is now active.",
          kind: "confirmation",
          priority: "normal",
          duration: 3000,
        });
      }
    },
    [clearDialogue, enqueue],
  );

  const setTypingEnabled = useCallback((value: boolean) => {
    setTypingEnabledState(value);
    writeStored(storageKeys.typing, value);
  }, []);

  const setTheme = useCallback(
    (value: "light" | "dark") => {
      setThemeState(value);
      document.documentElement.dataset.theme = value;
      writeStored(storageKeys.theme, value);
      if (canSpeak(dialogueMode, "action"))
        enqueue(
          createDialogue(
            value === "dark" ? "theme-dark" : "theme-light",
            personality,
          ),
        );
    },
    [dialogueMode, enqueue, personality],
  );

  const resetMemory = useCallback(() => {
    Object.values(storageKeys).forEach((key) => {
      if (key !== storageKeys.feedback) window.localStorage.removeItem(key);
    });
    setPersonalityState("friendly");
    setDialogueModeState("full");
    setTypingEnabledState(true);
    setThemeState("light");
    document.documentElement.dataset.theme = "light";
    enqueue(createDialogue("memory-reset", "friendly"));
  }, [enqueue]);

  const value = useMemo<TalkContextValue>(
    () => ({
      currentMessage,
      displayedText,
      isTyping,
      speak,
      speakText,
      clearDialogue,
      personality,
      setPersonality,
      dialogueMode,
      setDialogueMode,
      typingEnabled,
      setTypingEnabled,
      theme,
      setTheme,
      recentMessages,
      resetMemory,
    }),
    [
      clearDialogue,
      currentMessage,
      dialogueMode,
      displayedText,
      isTyping,
      personality,
      recentMessages,
      resetMemory,
      setDialogueMode,
      setPersonality,
      setTheme,
      setTypingEnabled,
      speak,
      speakText,
      theme,
      typingEnabled,
    ],
  );

  return <TalkContext.Provider value={value}>{children}</TalkContext.Provider>;
}
