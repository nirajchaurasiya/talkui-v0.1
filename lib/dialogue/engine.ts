import { dialogueLibrary } from "./messages";
import { intentKinds } from "./intents";
import type {
  DialogueIntent,
  DialogueRequest,
  Personality,
} from "@/types/dialogue";

const previousIndex = new Map<string, number>();

export function createDialogue(
  intent: DialogueIntent,
  personality: Personality,
): DialogueRequest {
  const options = dialogueLibrary[personality][intent];
  const key = `${personality}:${intent}`;
  const lastIndex = previousIndex.get(key) ?? -1;
  let index = Math.floor(Math.random() * options.length);

  if (options.length > 1 && index === lastIndex) {
    index = (index + 1) % options.length;
  }

  previousIndex.set(key, index);
  const kind = intentKinds[intent];
  const priority = kind === "warning" || kind === "error" ? "high" : "normal";

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    text: options[index],
    intent,
    kind,
    priority,
    duration:
      priority === "high" ? 5000 : Math.max(1600, options[index].length * 28),
  };
}
