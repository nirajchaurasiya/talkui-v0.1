"use client";

import { useTalk } from "@/hooks/useTalk";

export function DialoguePanel() {
  const { currentMessage, displayedText, isTyping, clearDialogue, dialogueMode } = useTalk();

  if (!currentMessage || dialogueMode === "silent") return null;

  return (
    <aside
      className={`dialogue-panel ${currentMessage.priority === "high" ? "dialogue-panel--warning" : ""}`}
      aria-live={currentMessage.priority === "high" ? "assertive" : "polite"}
      aria-atomic="true"
    >
      <div className="dialogue-orb" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="dialogue-copy">
        <span className="dialogue-label">
          {currentMessage.priority === "high" ? "Attention" : "TalkUI"}
        </span>
        <p>{displayedText}<span className={isTyping ? "typing-caret" : "typing-caret typing-caret--hidden"}>|</span></p>
      </div>
      <button className="dialogue-close" onClick={clearDialogue} aria-label="Dismiss message">×</button>
    </aside>
  );
}

