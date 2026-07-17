"use client";

import { useEffect, useRef, useState } from "react";
import { DialoguePanel } from "@/components/dialogue/DialoguePanel";
import { Icon } from "@/components/navigation/Icon";
import { HomePage } from "./HomePage";
import { ProjectsPage } from "./ProjectsPage";
import { ProfilePage } from "./ProfilePage";
import { NotificationsPage } from "./NotificationsPage";
import { SettingsPage } from "@/components/settings/SettingsPage";
import { useTalk } from "@/hooks/useTalk";
import { readStored, storageKeys, writeStored } from "@/lib/storage";
import type { DialogueIntent } from "@/types/dialogue";
import { AboutPage } from "@/components/demo/AboutPage";
import { ExperimentIntro } from "@/components/experiment/ExperimentIntro";
import { ExperimentStatus } from "@/components/experiment/ExperimentStatus";
import { useExperiment } from "@/context/ExperimentProvider";
type Section =
  | "home"
  | "projects"
  | "profile"
  | "notifications"
  | "about"
  | "settings";

const navItems: Array<{
  id: Section;
  label: string;
  icon: string;
  intent: DialogueIntent;
}> = [
  { id: "home", label: "Home", icon: "home", intent: "navigate-home" },
  {
    id: "projects",
    label: "Projects",
    icon: "projects",
    intent: "navigate-projects",
  },
  {
    id: "profile",
    label: "Profile",
    icon: "profile",
    intent: "navigate-profile",
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: "notifications",
    intent: "navigate-notifications",
  },
  {
    id: "settings",
    label: "Settings",
    icon: "settings",
    intent: "open-settings",
  },
  {
    id: "about",
    label: "About",
    icon: "about",
    intent: "navigate-about",
  },
];

export function TalkUIApp() {
  const { speak, personality, dialogueMode } = useTalk();
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [isNavigating, setIsNavigating] = useState(false);
  const navigationTimer = useRef<number | null>(null);
  const { started, markTask } = useExperiment();
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveSection(readStored<Section>(storageKeys.lastSection, "home"));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function navigate(item: (typeof navItems)[number]) {
    if (item.id === activeSection && !isNavigating) return;

    speak(item.intent);
    setIsNavigating(true);

    if (navigationTimer.current !== null) {
      window.clearTimeout(navigationTimer.current);
    }

    navigationTimer.current = window.setTimeout(() => {
      setActiveSection(item.id);
      if (item.id === "projects") {
        markTask("projects");
      }
      setIsNavigating(false);
      writeStored(storageKeys.lastSection, item.id);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      navigationTimer.current = null;
    }, 180);
  }
  if (!started) {
    return <ExperimentIntro />;
  }
  function openSettings() {
    const settingsItem = navItems.find((item) => item.id === "settings");

    if (settingsItem) {
      navigate(settingsItem);
    }
  }
  function goToSection(section: Section) {
    const item = navItems.find(
      (navigationItem) => navigationItem.id === section,
    );

    if (!item) return;

    if (section === activeSection) {
      if (section === "home") {
        document.getElementById("action-lab")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      return;
    }

    navigate(item);
  }
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <div>
            <strong>
              TalkUI <small className="version-badge">v0.1</small>
            </strong>
            <span>Research prototype</span>
          </div>
        </div>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={
                activeSection === item.id
                  ? "nav-item nav-item--active"
                  : "nav-item"
              }
              onClick={() => navigate(item)}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.id === "notifications" && <em>3</em>}
            </button>
          ))}
        </nav>
        <div className="sidebar-status">
          <span className="status-dot" />
          <div>
            <strong>{dialogueMode} dialogue</strong>
            <span>{personality} personality</span>
          </div>
        </div>
        <p className="sidebar-note">
          <span>0% AI</span> Every response is predefined.
        </p>
      </aside>

      <header className="mobile-header">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <div>
            <strong>TalkUI</strong>
            <span>Research prototype</span>
          </div>
        </div>
        <span className="mobile-mode">{dialogueMode}</span>
      </header>

      <main
        className={
          isNavigating ? "main-content main-content--changing" : "main-content"
        }
      >
        {" "}
        <ExperimentStatus onGoToSection={goToSection} />
        {activeSection === "home" && <HomePage onOpenSettings={openSettings} />}
        {activeSection === "projects" && <ProjectsPage />}
        {activeSection === "profile" && <ProfilePage />}
        {activeSection === "notifications" && <NotificationsPage />}
        {activeSection === "about" && <AboutPage />}
        {activeSection === "settings" && <SettingsPage />}
      </main>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={
              activeSection === item.id
                ? "mobile-nav-item mobile-nav-item--active"
                : "mobile-nav-item"
            }
            onClick={() => navigate(item)}
            aria-current={activeSection === item.id ? "page" : undefined}
          >
            <Icon name={item.icon} size={19} />
            <span>
              {item.label === "Notifications" ? "Signals" : item.label}
            </span>
          </button>
        ))}
      </nav>
      <DialoguePanel />
    </div>
  );
}
