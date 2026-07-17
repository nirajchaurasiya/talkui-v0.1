"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/navigation/Icon";
import { useTalk } from "@/hooks/useTalk";
import { useExperiment } from "@/context/ExperimentProvider";
export function ActionDemos() {
  const { speak, clearDialogue, theme, setTheme } = useTalk();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const { markTask } = useExperiment();
  function requestDelete() {
    speak("delete-warning");
    window.setTimeout(() => setDeleteOpen(true), 420);
  }

  function startUpload() {
    if (uploadProgress !== null) return;
    speak("upload-start");
    setUploadProgress(0);
    markTask("upload");
  }

  useEffect(() => {
    if (uploadProgress === null || uploadProgress >= 100) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(uploadProgress + 10, 100);
      setUploadProgress(next);
      if (next === 100) {
        speak("upload-success");
        window.setTimeout(() => setUploadProgress(null), 1300);
        markTask("upload");
      }
    }, 150);
    return () => window.clearTimeout(timer);
  }, [speak, uploadProgress]);

  function startDownload() {
    if (downloading) return;
    setDownloading(true);
    speak("download-start");
    window.setTimeout(() => {
      const blob = new Blob(
        [
          "TalkUI demo file\n\nThis download was triggered by a deterministic interface action.\nNo AI generated this message.",
        ],
        { type: "text/plain" },
      );
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "talkui-demo.txt";
      link.click();
      URL.revokeObjectURL(url);
      setDownloading(false);
      speak("download-success");
    }, 900);
  }

  function toggleSession() {
    const next = !loggedIn;
    setLoggedIn(next);
    speak(next ? "login" : "logout");
  }

  const actions = [
    {
      id: "save",
      title: "Save changes",
      copy: "Acknowledge that the user’s work is secure.",
      label: "Save",
      onClick: () => speak("save-success"),
      status: "Instant",
    },
    {
      id: "trash",
      title: "Delete item",
      copy: "Warn before opening a confirmation decision.",
      label: "Delete",
      onClick: requestDelete,
      status: "High priority",
    },
    {
      id: "upload",
      title: "Upload file",
      copy: "Communicate both the start and completion state.",
      label: uploadProgress === null ? "Upload" : `${uploadProgress}%`,
      onClick: startUpload,
      status: "Progress",
    },
    {
      id: "download",
      title: "Download file",
      copy: "Explain the delay before the file becomes ready.",
      label: downloading ? "Preparing…" : "Download",
      onClick: startDownload,
      status: "Short delay",
    },
    {
      id: "session",
      title: loggedIn ? "End session" : "Start session",
      copy: "Give entry and exit moments a clear social cue.",
      label: loggedIn ? "Log out" : "Log in",
      onClick: toggleSession,
      status: loggedIn ? "Signed in" : "Signed out",
    },
    {
      id: "palette",
      title: "Change theme",
      copy: "Turn a visual preference into contextual feedback.",
      label: theme === "light" ? "Go dark" : "Go light",
      onClick: () => {
        setTheme(theme === "light" ? "dark" : "light");
        markTask("theme");
      },
      status: theme,
    },
  ];

  return (
    <section
      id="action-lab"
      className="section-block"
      aria-labelledby="action-demo-title"
    >
      <div className="section-heading">
        <div>
          <span>INTERACTION LAB</span>
          <h2 id="action-demo-title">Try ordinary actions.</h2>
        </div>
        <p>
          The action stays familiar. Only the interface response changes. Pay
          attention to what feels helpful and what feels excessive.
        </p>
      </div>
      <div className="action-grid">
        {actions.map((action) => (
          <article className="action-card" key={action.id}>
            <div className="action-card-top">
              <span className="action-icon">
                <Icon name={action.id} />
              </span>
              <em>{action.status}</em>
            </div>
            <h3>{action.title}</h3>
            <p>{action.copy}</p>
            {action.id === "upload" && uploadProgress !== null && (
              <div
                className="progress-track"
                aria-label={`Upload ${uploadProgress}%`}
              >
                <i style={{ width: `${uploadProgress}%` }} />
              </div>
            )}
            <button
              className="card-action"
              onClick={action.onClick}
              disabled={action.id === "download" && downloading}
            >
              {action.label}
              <Icon name="arrow" size={16} />
            </button>
          </article>
        ))}
      </div>
      {deleteOpen && (
        <DeleteModal
          onConfirm={() => {
            setDeleteOpen(false);
            clearDialogue();
            window.setTimeout(() => speak("delete-success"), 0);
          }}
          onCancel={() => {
            setDeleteOpen(false);
            clearDialogue();
            window.setTimeout(() => {
              speak("delete-cancelled");
              markTask("upload");
            }, 0);
          }}
        />
      )}
    </section>
  );
}

function DeleteModal({
  onConfirm,
  onCancel,
}: {
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cancelRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onCancel]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        className="confirm-modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        aria-describedby="delete-copy"
      >
        <span className="modal-warning">
          <Icon name="trash" />
        </span>
        <div>
          <small>IRREVERSIBLE ACTION</small>
          <h3 id="delete-title">Remove this demo item?</h3>
          <p id="delete-copy">
            This is a simulation. No real data will be deleted, but the
            interaction behaves like a destructive action.
          </p>
        </div>
        <div className="modal-actions">
          <button
            ref={cancelRef}
            className="button button--ghost"
            onClick={onCancel}
          >
            Keep item
          </button>
          <button className="button button--danger" onClick={onConfirm}>
            Remove item
          </button>
        </div>
      </div>
    </div>
  );
}
