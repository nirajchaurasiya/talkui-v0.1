"use client";

import { FormEvent, useState } from "react";
import { Icon } from "@/components/navigation/Icon";
import { useTalk } from "@/hooks/useTalk";
import { readStored, storageKeys, writeStored } from "@/lib/storage";
import { useExperiment } from "@/context/ExperimentProvider";
const statements = [
  { id: "human", label: "The interface felt more human." },
  {
    id: "understanding",
    label: "The dialogue helped me understand what was happening.",
  },
  { id: "enjoyable", label: "The messages were enjoyable." },
  { id: "distracting", label: "The messages became distracting." },
  { id: "reuse", label: "I would use this feature in another application." },
] as const;

type Ratings = Partial<Record<(typeof statements)[number]["id"], number>>;

export function FeedbackPanel() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const { speak, personality, dialogueMode, typingEnabled } = useTalk();
  const [ratings, setRatings] = useState<Ratings>({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const { tasks, completedCount, totalTasks, isComplete } = useExperiment();
  const [submitting, setSubmitting] = useState(false);
  async function submitFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (Object.keys(ratings).length !== statements.length) {
      setError("Please rate all five statements before submitting.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const existing = readStored<Record<string, unknown>[]>(
      storageKeys.feedback,
      [],
    );
    const preferredCondition = String(form.get("preferredCondition") ?? "");

    const delayedMessage = String(form.get("delayedMessage") ?? "");

    if (!preferredCondition || !delayedMessage) {
      setError("Please answer the comparison questions.");
      return;
    }
    const response = {
      id: `feedback-${Date.now()}`,
      submittedAt: new Date().toISOString(),

      participant: {
        role: String(form.get("participantRole") ?? "").trim(),
      },

      condition: {
        personality,
        dialogueMode,
        typingEnabled,
      },
      ratings,
      comments: {
        favoriteMessage: String(form.get("favoriteMessage") ?? ""),
        unnecessaryMessage: String(form.get("unnecessaryMessage") ?? ""),
        usefulContext: String(form.get("usefulContext") ?? ""),
        other: String(form.get("other") ?? ""),
      },
      experiment: {
        completedCount,
        totalTasks,
        tasks,
        preferredCondition,
        delayedMessage,
      },
    };
    setSubmitting(true);
    setError("");

    try {
      const request = await fetch("/api/feedback", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(response),
      });

      const result = (await request.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!request.ok || !result.success) {
        throw new Error(result.error ?? "Feedback submission failed.");
      }

      // Keep a browser copy as a backup.
      writeStored(storageKeys.feedback, [...existing, response]);

      setSubmitted(true);
      speak("feedback-success");
    } catch (submissionError) {
      console.error(submissionError);

      // Save locally if the database or network is unavailable.
      writeStored(storageKeys.feedback, [...existing, response]);

      setError(
        "We could not send your response automatically. It is saved in this browser. Please check your connection and try submitting again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function exportFeedback() {
    const feedback = readStored<Record<string, unknown>[]>(
      storageKeys.feedback,
      [],
    );
    const blob = new Blob(
      [
        JSON.stringify(
          { exportedAt: new Date().toISOString(), feedback },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "talkui-feedback.json";
    link.click();
    URL.revokeObjectURL(url);
  }
  async function copyLatestFeedback() {
    const feedback = readStored<Record<string, unknown>[]>(
      storageKeys.feedback,
      [],
    );

    const latestResponse = feedback[feedback.length - 1];

    if (!latestResponse) {
      setCopyStatus("failed");
      return;
    }

    try {
      await navigator.clipboard.writeText(
        JSON.stringify(latestResponse, null, 2),
      );

      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }
  return (
    <section className="feedback-panel" aria-labelledby="feedback-title">
      <div className="feedback-intro">
        <span className="feedback-number">04</span>
        <div className="eyebrow">
          <span className="pulse-dot" /> Research feedback
        </div>
        <h2 id="feedback-title">
          What changed
          <br />
          when the UI talked?
        </h2>
        <p className="feedback-privacy">
          Submitted feedback is sent to the TalkUI researcher. Sharing your role
          or field is optional. TalkUI does not request sensitive personal
          information.
        </p>
        <div className="current-condition">
          <span>Test condition</span>
          <strong>
            {dialogueMode} · {personality} · typing{" "}
            {typingEnabled ? "on" : "off"}
          </strong>
        </div>
        <button
          className="button button--ghost export-button"
          type="button"
          onClick={exportFeedback}
        >
          <Icon name="download" size={17} /> Export stored feedback
        </button>
      </div>

      {submitted ? (
        <div className="feedback-thanks">
          <div className="feedback-share">
            <button
              type="button"
              className="button button--primary"
              onClick={copyLatestFeedback}
            >
              {copyStatus === "copied"
                ? "Feedback copied ✓"
                : "Copy my feedback"}
            </button>

            <button
              type="button"
              className="button button--ghost"
              onClick={exportFeedback}
            >
              Download feedback file
            </button>

            {copyStatus === "failed" && (
              <span>
                Copying was blocked. Download the feedback file instead.
              </span>
            )}
          </div>
          <span>
            <Icon name="check" size={28} />
          </span>
          <h3>Feedback submitted.</h3>

          <p>
            Your response was successfully sent to the TalkUI researcher. You do
            not need to copy or send anything else.
          </p>
          <button
            className="button button--ghost"
            onClick={() => setSubmitted(false)}
          >
            Add another response
          </button>
        </div>
      ) : (
        <form className="feedback-form" onSubmit={submitFeedback}>
          <div className="participant-context">
            <label htmlFor="participantRole">
              Name or Field
              <span>Optional</span>
            </label>

            <input
              id="participantRole"
              name="participantRole"
              type="text"
              maxLength={100}
              autoComplete="organization-title"
              placeholder="Harry, Student"
            />

            <p>
              This helps us understand whether different types of users
              experience TalkUI differently.
            </p>
          </div>
          <div className="scale-key">
            <span>Strongly disagree</span>
            <span>Strongly agree</span>
          </div>
          {statements.map((statement) => (
            <fieldset className="rating-row" key={statement.id}>
              <legend>{statement.label}</legend>
              <div className="rating-options">
                {[1, 2, 3, 4, 5].map((value) => (
                  <label
                    key={value}
                    className={
                      ratings[statement.id] === value
                        ? "rating-option rating-option--selected"
                        : "rating-option"
                    }
                  >
                    <input
                      type="radio"
                      name={statement.id}
                      value={value}
                      checked={ratings[statement.id] === value}
                      onChange={() =>
                        setRatings((current) => ({
                          ...current,
                          [statement.id]: value,
                        }))
                      }
                    />
                    <span>{value}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="comparison-questions">
            <fieldset>
              <legend>Which condition did you prefer?</legend>

              {["Full", "Minimal", "Silent", "No preference"].map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name="preferredCondition"
                    value={option.toLowerCase()}
                  />

                  <span>{option}</span>
                </label>
              ))}
            </fieldset>

            <fieldset>
              <legend>
                Did any message arrive too late or refer to an action you had
                already left?
              </legend>

              {["Yes", "No", "Not sure"].map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name="delayedMessage"
                    value={option.toLowerCase()}
                  />

                  <span>{option}</span>
                </label>
              ))}
            </fieldset>
          </div>
          <div className="text-feedback-grid">
            <label>
              Which message did you like most?
              <textarea
                name="favoriteMessage"
                rows={2}
                placeholder="A message that felt useful or delightful…"
              />
            </label>

            <label>
              Which message felt unnecessary?
              <textarea
                name="unnecessaryMessage"
                rows={2}
                placeholder="A message you could do without…"
              />
            </label>

            <label>
              Where would this interface be useful?
              <textarea
                name="usefulContext"
                rows={2}
                placeholder="For example, banking, learning, or creative tools…"
              />
            </label>

            <label>
              Any other feedback?
              <textarea
                name="other"
                rows={2}
                placeholder="Anything we did not ask…"
              />
            </label>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <p className="feedback-privacy">
            Submitted feedback is sent to the TalkUI researcher and stored in a
            research database. TalkUI does not request your name, email address,
            or other sensitive personal information.
          </p>

          <button
            className="button button--primary submit-feedback"
            type="submit"
            disabled={submitting}
          >
            {submitting ? (
              "Submitting…"
            ) : (
              <>
                Submit feedback
                <Icon name="arrow" size={17} />
              </>
            )}
          </button>
        </form>
      )}
    </section>
  );
}
