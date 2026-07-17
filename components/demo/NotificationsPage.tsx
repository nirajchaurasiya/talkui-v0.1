"use client";

import { useState } from "react";
import { Icon } from "@/components/navigation/Icon";
import { useTalk } from "@/hooks/useTalk";
import { PageIntro } from "./ProjectsPage";
import { useExperiment } from "@/context/ExperimentProvider";
const initialNotifications = [
  {
    id: 1,
    title: "Project upload complete",
    copy: "Adaptive Dashboard is ready for review.",
    time: "4 min",
    read: false,
    type: "success",
  },
  {
    id: 2,
    title: "Feedback response stored",
    copy: "A new local research response was recorded.",
    time: "1 hr",
    read: false,
    type: "signal",
  },
  {
    id: 3,
    title: "Weekly experiment reminder",
    copy: "Try the interface again in Silent mode.",
    time: "3 hr",
    read: false,
    type: "reminder",
  },
  {
    id: 4,
    title: "Profile preferences saved",
    copy: "Your dialogue settings were updated.",
    time: "Yesterday",
    read: true,
    type: "success",
  },
];

export function NotificationsPage() {
  const { speak } = useTalk();
  const [notifications, setNotifications] = useState(initialNotifications);
  const unread = notifications.filter((item) => !item.read).length;
  const { markTask } = useExperiment();
  function markAllRead() {
    setNotifications((items) => items.map((item) => ({ ...item, read: true })));
    speak("notification-updated");
    markTask("notifications");
  }

  function toggleRead(id: number) {
    setNotifications((items) =>
      items.map((item) =>
        item.id === id ? { ...item, read: !item.read } : item,
      ),
    );
    speak("notification-updated");
    markTask("notifications");
  }

  return (
    <div className="page-stack">
      <PageIntro
        eyebrow="RECENT SIGNALS"
        title="Notifications"
        copy={`${unread} unread demo notifications waiting for your attention.`}
        action={
          <button
            className="button button--ghost"
            onClick={markAllRead}
            disabled={unread === 0}
          >
            <Icon name="check" size={17} /> Mark all read
          </button>
        }
      />
      <section className="notification-list" aria-label="Notifications">
        {notifications.map((item) => (
          <article
            className={
              item.read
                ? "notification-row"
                : "notification-row notification-row--unread"
            }
            key={item.id}
          >
            <span
              className={`notification-symbol notification-symbol--${item.type}`}
            >
              <Icon
                name={
                  item.type === "success"
                    ? "check"
                    : item.type === "signal"
                      ? "spark"
                      : "notifications"
                }
              />
            </span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.copy}</p>
            </div>
            <time>{item.time}</time>
            <button
              onClick={() => toggleRead(item.id)}
              aria-label={
                item.read
                  ? `Mark ${item.title} as unread`
                  : `Mark ${item.title} as read`
              }
            >
              <span />
              {item.read ? "Mark unread" : "Mark read"}
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
