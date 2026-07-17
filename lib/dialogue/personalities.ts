import type { Personality } from "@/types/dialogue";

export interface PersonalityDefinition {
  id: Personality;
  name: string;
  example: string;
  symbol: string;
}

export const personalityDefinitions: PersonalityDefinition[] = [
  { id: "friendly", name: "Friendly", example: "Let’s see what you’ve been building.", symbol: "☺" },
  { id: "professional", name: "Professional", example: "Opening the projects section.", symbol: "P" },
  { id: "sci-fi", name: "Sci-Fi", example: "Initializing project archive.", symbol: "✦" },
  { id: "minimal", name: "Minimal", example: "Opening projects.", symbol: "—" },
];

