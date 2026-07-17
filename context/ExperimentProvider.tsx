"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { readStored, storageKeys, writeStored } from "@/lib/storage";

export type ExperimentTask =
  | "projects"
  | "profile"
  | "notifications"
  | "upload"
  | "delete"
  | "theme"
  | "silent";

export const experimentTasks: Array<{
  id: ExperimentTask;
  label: string;
  instruction: string;
  destination: "home" | "projects" | "profile" | "notifications" | "settings";
}> = [
  {
    id: "projects",
    label: "Open Projects",
    instruction: "Visit the Projects section.",
    destination: "projects",
  },
  {
    id: "profile",
    label: "Save the demo profile",
    instruction: "Open Profile and select Save profile.",
    destination: "profile",
  },
  {
    id: "notifications",
    label: "Update a notification",
    instruction: "Open Notifications and mark one notification as read.",
    destination: "notifications",
  },
  {
    id: "upload",
    label: "Complete the simulated upload",
    instruction: "Return Home and complete the Upload action.",
    destination: "home",
  },
  {
    id: "delete",
    label: "Attempt deletion and cancel",
    instruction: "Select Delete, then choose Keep item.",
    destination: "home",
  },
  {
    id: "theme",
    label: "Change the theme",
    instruction: "Open Settings and change the theme.",
    destination: "settings",
  },
  {
    id: "silent",
    label: "Try Silent mode",
    instruction: "Open Settings and activate Silent mode.",
    destination: "settings",
  },
];

type TaskProgress = Record<ExperimentTask, boolean>;

const defaultProgress: TaskProgress = {
  projects: false,
  profile: false,
  notifications: false,
  upload: false,
  delete: false,
  theme: false,
  silent: false,
};

interface ExperimentContextValue {
  started: boolean;
  tasks: TaskProgress;
  completedCount: number;
  totalTasks: number;
  isComplete: boolean;
  startExperiment: () => void;
  markTask: (task: ExperimentTask) => void;
  resetExperiment: () => void;
}

const ExperimentContext = createContext<ExperimentContextValue | null>(null);

export function ExperimentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [started, setStarted] = useState(false);
  const [tasks, setTasks] = useState<TaskProgress>(defaultProgress);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStarted(readStored(storageKeys.experimentStarted, false));

      setTasks(readStored(storageKeys.experimentTasks, defaultProgress));
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const startExperiment = useCallback(() => {
    setStarted(true);
    writeStored(storageKeys.experimentStarted, true);
  }, []);

  const markTask = useCallback((task: ExperimentTask) => {
    setTasks((current) => {
      if (current[task]) return current;

      const updated = {
        ...current,
        [task]: true,
      };

      writeStored(storageKeys.experimentTasks, updated);

      return updated;
    });
  }, []);

  const resetExperiment = useCallback(() => {
    setStarted(false);
    setTasks(defaultProgress);

    writeStored(storageKeys.experimentStarted, false);
    writeStored(storageKeys.experimentTasks, defaultProgress);
  }, []);

  const completedCount = Object.values(tasks).filter(Boolean).length;
  const totalTasks = experimentTasks.length;

  const value = useMemo(
    () => ({
      started,
      tasks,
      completedCount,
      totalTasks,
      isComplete: completedCount === totalTasks,
      startExperiment,
      markTask,
      resetExperiment,
    }),
    [
      started,
      tasks,
      completedCount,
      totalTasks,
      startExperiment,
      markTask,
      resetExperiment,
    ],
  );

  return (
    <ExperimentContext.Provider value={value}>
      {children}
    </ExperimentContext.Provider>
  );
}

export function useExperiment() {
  const context = useContext(ExperimentContext);

  if (!context) {
    throw new Error("useExperiment must be used inside ExperimentProvider");
  }

  return context;
}
