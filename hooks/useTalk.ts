"use client";

import { useContext } from "react";
import { TalkContext } from "@/context/TalkProvider";

export function useTalk() {
  const context = useContext(TalkContext);
  if (!context) throw new Error("useTalk must be used inside TalkProvider");
  return context;
}

