"use client";

import { experimentTasks, useExperiment } from "@/context/ExperimentProvider";

import { useTalk } from "@/hooks/useTalk";

export function ExperimentStatus({
  onGoToSection,
}: {
  onGoToSection: (
    section: "home" | "projects" | "profile" | "notifications" | "settings",
  ) => void;
}) {
  const { tasks, completedCount, totalTasks, isComplete } = useExperiment();

  const { dialogueMode, personality, typingEnabled } = useTalk();

  const percentage = (completedCount / totalTasks) * 100;
  const nextTask = experimentTasks.find((task) => !tasks[task.id]);
  return (
    <section className="experiment-status">
      <div className="experiment-status-top">
        <div>
          <span>Current condition</span>

          <strong>
            {dialogueMode} · {personality} · typing{" "}
            {typingEnabled ? "on" : "off"}
          </strong>
        </div>

        <div className="experiment-progress-label">
          {isComplete
            ? "Ready for feedback"
            : `${completedCount} of ${totalTasks} tasks`}
        </div>
      </div>

      <div className="experiment-progress-track">
        <span style={{ width: `${percentage}%` }} />
      </div>
      {nextTask ? (
        <div className="next-task-card">
          <div>
            <span>Do this next</span>
            <strong>{nextTask.label}</strong>
            <p>{nextTask.instruction}</p>
          </div>

          <button
            type="button"
            onClick={() => onGoToSection(nextTask.destination)}
          >
            Go there →
          </button>
        </div>
      ) : (
        <div className="next-task-card next-task-card--complete">
          <div>
            <span>Experiment complete</span>
            <strong>You completed all seven tasks.</strong>
            <p>Return Home and submit your feedback.</p>
          </div>

          <button type="button" onClick={() => onGoToSection("home")}>
            Give feedback →
          </button>
        </div>
      )}

      <details className="experiment-checklist">
        <summary>View task checklist</summary>

        <div>
          {experimentTasks.map((task) => (
            <p key={task.id} className={tasks[task.id] ? "completed" : ""}>
              <span>{tasks[task.id] ? "✓" : "○"}</span>
              {task.label}
            </p>
          ))}
        </div>
      </details>
    </section>
  );
}
