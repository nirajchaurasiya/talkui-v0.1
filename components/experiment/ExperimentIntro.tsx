"use client";

import { experimentTasks, useExperiment } from "@/context/ExperimentProvider";

import { useTalk } from "@/hooks/useTalk";

export function ExperimentIntro() {
  const { startExperiment } = useExperiment();
  const { clearDialogue } = useTalk();

  function begin() {
    clearDialogue();
    startExperiment();
  }

  return (
    <main className="experiment-intro">
      <section className="experiment-intro-card">
        <span className="experiment-version">TalkUI v0.1</span>

        <p className="experiment-eyebrow">Interaction experiment</p>

        <h1>
          Notice what changes
          <br />
          when the interface talks.
        </h1>

        <p className="experiment-description">
          This prototype explores how short contextual messages affect the
          experience of using software. Complete the tasks and share your honest
          reaction, including anything distracting or unnecessary.
        </p>

        <div className="intro-task-list">
          {experimentTasks.map((task, index) => (
            <div key={task.id}>
              <span>{index + 1}</span>
              <p>{task.label}</p>
            </div>
          ))}
        </div>

        <button
          className="button button--primary start-experiment"
          onClick={begin}
        >
          Start experiment →
        </button>

        <p className="intro-privacy">
          No personal information is collected or sent to a server.
        </p>
      </section>
    </main>
  );
}
