"use client";

import { Icon } from "@/components/navigation/Icon";
import { useTalk } from "@/hooks/useTalk";
import { personalityDefinitions } from "@/lib/dialogue/personalities";
import type { DialogueMode } from "@/types/dialogue";
import { PageIntro } from "@/components/demo/ProjectsPage";
import { useExperiment } from "@/context/ExperimentProvider";
const modes: Array<{ id: DialogueMode; name: string; copy: string }> = [
  {
    id: "full",
    name: "Full",
    copy: "Navigation, actions, confirmations, warnings and errors.",
  },
  {
    id: "minimal",
    name: "Minimal",
    copy: "Confirmations, warnings and errors only.",
  },
  {
    id: "silent",
    name: "Silent",
    copy: "No dialogue. Use as the control condition.",
  },
];

export function SettingsPage() {
  const {
    personality,
    setPersonality,
    dialogueMode,
    setDialogueMode,
    typingEnabled,
    setTypingEnabled,
    theme,
    setTheme,
    resetMemory,
  } = useTalk();
  const { markTask, resetExperiment } = useExperiment();
  function changeDialogueMode(mode: DialogueMode) {
    setDialogueMode(mode);

    if (mode === "silent") {
      markTask("silent");
    }
  }
  return (
    <div className="page-stack">
      <PageIntro
        eyebrow="CONTROL PANEL"
        title="Settings"
        copy="Change one variable at a time, then repeat an interaction to compare how it feels."
      />
      <section className="settings-grid">
        <article className="settings-card settings-card--wide">
          <div className="settings-card-heading">
            <div>
              <span>VOICE</span>
              <h2>Personality</h2>
              <p>
                The intent stays constant. Only the predefined wording changes.
              </p>
            </div>
            <span className="selection-pill">{personality}</span>
          </div>
          <div className="personality-grid">
            {personalityDefinitions.map((item) => (
              <button
                key={item.id}
                className={
                  personality === item.id
                    ? "personality-option personality-option--active"
                    : "personality-option"
                }
                onClick={() => setPersonality(item.id)}
                aria-pressed={personality === item.id}
              >
                <span>{item.symbol}</span>
                <strong>{item.name}</strong>
                <small>“{item.example}”</small>
                {personality === item.id && (
                  <i>
                    <Icon name="check" size={14} />
                  </i>
                )}
              </button>
            ))}
          </div>
        </article>
        <article className="settings-card settings-card--wide">
          <div className="settings-card-heading">
            <div>
              <span>FREQUENCY</span>
              <h2>Dialogue mode</h2>
              <p>Compare different levels of communication.</p>
            </div>
            <span className="selection-pill">{dialogueMode}</span>
          </div>
          <div className="mode-grid">
            {modes.map((mode) => (
              <button
                key={mode.id}
                className={
                  dialogueMode === mode.id
                    ? "mode-option mode-option--active"
                    : "mode-option"
                }
                onClick={() => changeDialogueMode(mode.id)}
                aria-pressed={dialogueMode === mode.id}
              >
                <span>
                  <i />
                  {mode.name}
                </span>
                <p>{mode.copy}</p>
              </button>
            ))}
          </div>
        </article>
        <article className="settings-card">
          <div className="settings-icon">
            <Icon name="palette" />
          </div>
          <div>
            <span>APPEARANCE</span>
            <h2>Theme</h2>
            <p>Choose the visual condition you prefer.</p>
          </div>
          <div className="segmented-control" role="group" aria-label="Theme">
            <button
              className={theme === "light" ? "active" : ""}
              onClick={() => {
                setTheme("light");
                markTask("theme");
              }}
              aria-pressed={theme === "light"}
            >
              Light
            </button>
            <button
              className={theme === "dark" ? "active" : ""}
              onClick={() => {
                setTheme("dark");
                markTask("theme");
              }}
              aria-pressed={theme === "dark"}
            >
              Dark
            </button>
          </div>
        </article>
        <article className="settings-card">
          <div className="settings-icon">
            <span className="type-symbol">Aa</span>
          </div>
          <div>
            <span>MOTION</span>
            <h2>Typing animation</h2>
            <p>Show messages character by character.</p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={typingEnabled}
              onChange={(event) => setTypingEnabled(event.target.checked)}
            />
            <span />
            <em>{typingEnabled ? "Enabled" : "Disabled"}</em>
          </label>
        </article>
        <article className="settings-card settings-card--reset">
          <div>
            <span>LOCAL MEMORY</span>
            <h2>Reset the experiment</h2>
            <p>
              Clears visit count and interface preferences. Stored research
              feedback is kept so it can still be exported.
            </p>
          </div>
          <button
            className="button button--danger-outline"
            onClick={() => {
              resetMemory();
              resetExperiment();
            }}
          >
            Reset demo memory
          </button>
        </article>
      </section>
    </div>
  );
}
