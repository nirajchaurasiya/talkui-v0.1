# TalkUI v0.1

TalkUI is a responsive research prototype exploring whether software can feel more human, understandable, and enjoyable through short contextual messages.

Instead of silently reacting to actions, TalkUI briefly acknowledges what the user is doing:

> “Done. Your changes are safe.”

> “Preparing the upload.”

> “Careful. This action cannot be undone.”

TalkUI does **not** use artificial intelligence, an LLM, a chatbot API, or generated responses. Every message comes from predefined dialogue libraries and state-based interface rules.

## Contents

- [Purpose](#purpose)
- [Research questions](#research-questions)
- [Features](#features)
- [Experiment flow](#experiment-flow)
- [Dialogue system](#dialogue-system)
- [Feedback and privacy](#feedback-and-privacy)
- [Technology and setup](#technology-and-setup)
- [Project structure](#project-structure)
- [Extending TalkUI](#extending-talkui)
- [Accessibility](#accessibility)
- [Research procedure](#research-procedure)
- [Troubleshooting](#troubleshooting)
- [Limitations and future work](#limitations-and-future-work)
- [Author and copyright](#author-and-copyright)

## Purpose

Most interfaces communicate through labels, visual changes, loading indicators, notifications, and confirmation states. TalkUI tests a complementary idea: software can briefly explain or acknowledge what is happening using short contextual sentences.

The prototype investigates whether contextual dialogue can:

- Make actions easier to understand
- Confirm that an action succeeded
- Reduce uncertainty during delays
- Make software feel more responsive and enjoyable
- Add personality without becoming a chatbot
- Remain helpful without becoming distracting

This is an experimental interaction pattern, not a production account system.

## Research questions

The primary research question is:

> Can short, predefined contextual messages make software feel more human and understandable without becoming distracting or slowing users down?

Secondary questions include:

- Which actions benefit most from dialogue?
- Which messages feel unnecessary?
- How much dialogue is too much?
- Does personality affect user preference?
- Does typing animation improve or weaken the experience?
- Do delayed messages describe actions users have already left?
- Do users prefer Full, Minimal, or Silent communication?
- In which applications would this interaction pattern be useful?

## What TalkUI is not

TalkUI is not:

- An AI assistant or chatbot
- An authentication system
- A customer-support bot
- A natural-language command interface
- An LLM experiment
- A system that generates responses
- A system that collects personal information
- A replacement for normal visual feedback

The engine selects sentences from a fixed library using known interface events. It does not interpret natural language, learn from participants, or contact an AI service.

## Features

### Interface

- Responsive desktop and mobile layouts
- Desktop sidebar navigation
- Mobile bottom navigation
- Floating contextual dialogue panel
- Light and dark themes
- Restrained animations and visible focus states
- Custom CSS with no external UI component library

### Navigation and pages

- **Home:** introduces the experiment and contains interactive demonstrations
- **Projects:** displays three fictional project cards
- **Profile:** displays a fictional demo profile with a save action
- **Notifications:** displays sample read and unread notifications
- **Settings:** controls theme, personality, dialogue mode, typing, and memory
- **About:** explains the concept, research purpose, privacy, and lack of AI

### Action demonstrations

- Save confirmation
- Delete warning, confirmation modal, cancellation, and success
- Simulated upload progress and completion
- Simulated download preparation and completion
- Simulated login and logout
- Theme switching

### Research features

- Neutral experiment introduction
- Guided seven-task flow
- Clear “do this next” instruction
- Progress indicator and completed-task checklist
- Five-point ratings and qualitative feedback
- Local feedback storage
- Copy and download JSON export

## Experiment flow

Participants complete these seven tasks:

1. Open Projects
2. Save the demo profile
3. Update a notification
4. Complete the simulated upload
5. Attempt deletion and cancel
6. Change the theme
7. Try Silent mode

Progress is stored locally so an accidental refresh does not immediately erase the session. A task should be marked complete only when its target action occurs, not merely when its page opens.

## Dialogue system

TalkUI uses a central dialogue engine managed by `TalkProvider`. Client components access it through `useTalk()`:

```tsx
const { speak, speakText, clearDialogue, setDialogueMode, setPersonality } =
  useTalk();
```

Components trigger semantic intents instead of choosing exact sentences:

```tsx
speak("save-success");
```

The provider manages:

- Current message and typing state
- Priority-aware dialogue queue
- Recent-message history and repetition prevention
- Dialogue mode and selected personality
- Typing-animation preference
- Automatic and manual dismissal
- Local preference storage

Example intents include:

```text
navigate-home
navigate-projects
navigate-profile
navigate-notifications
open-settings
navigate-about
save-success
delete-warning
delete-success
delete-cancelled
upload-start
upload-success
download-start
download-success
theme-dark
theme-light
login
logout
feedback-success
```

### Personalities

The underlying intent stays the same; only its predefined wording changes.

- **Friendly:** “Let’s see what you’ve been building.”
- **Professional:** “Opening the projects section.”
- **Sci-Fi:** “Initializing project archive.”
- **Minimal:** “Opening projects.”

### Dialogue modes

- **Full:** navigation, actions, confirmations, warnings, and errors
- **Minimal:** confirmations, warnings, and errors only
- **Silent:** no contextual dialogue

The interface must remain understandable in Silent mode because dialogue supplements normal visual feedback rather than replacing it.

### Timing and queue behavior

- Messages appear one at a time
- Warnings and errors can take priority
- Normal messages disappear automatically
- Warnings remain visible longer
- Users can dismiss the current message
- Typing is fast and can be disabled
- Consecutive responses for the same intent should not repeat
- New navigation should replace stale queued navigation messages
- Pending navigation timeouts should be cancelled when a newer destination is selected

## Memory and localStorage

TalkUI uses browser `localStorage` for lightweight prototype memory:

- Visit count
- Theme
- Personality
- Dialogue mode
- Typing preference
- Last opened section
- Experiment progress
- Completed tasks
- Submitted feedback

Greeting behavior can change by visit count:

- First visit: “Welcome to TalkUI. This interface responds to what you do.”
- Returning visit: “Welcome back.”
- After several visits: “Good to see you again.”

Resetting demo memory removes stored preferences, progress, visit history, and feedback. Export required responses before resetting.

## Feedback and privacy

The feedback form asks participants to rate from 1 to 5:

1. The interface felt more human.
2. The dialogue helped me understand what was happening.
3. The messages were enjoyable.
4. The messages became distracting.
5. I would use this feature in another application.

It also asks:

- Which condition did you prefer?
- Did any message arrive too late or refer to an action you had already left?
- Which message did you like most?
- Which message felt unnecessary?
- Where would this interface be useful?
- Any other feedback?

The exported response includes the active personality, dialogue mode, typing preference, ratings, comments, and completed task count.

### Collecting participant data

Feedback is not automatically transmitted. After submission:

1. Click **Copy feedback JSON** or **Download feedback JSON**.
2. Send the copied response or file to the researcher.
3. Save it with a non-identifying code such as `talkui-p03-feedback.json`.
4. Reset the prototype before the next participant.

Do not use participant names in filenames.

### Privacy

TalkUI v0.1 does not require authentication and does not intentionally collect names, email addresses, passwords, payment details, location, or other sensitive information. Data remains in the participant’s browser unless they manually export and share it.

Do not ask participants to enter sensitive information in feedback fields. If the prototype is hosted externally, review the hosting provider’s independent logging and privacy behavior.

## Technology and setup

### Stack

- Next.js App Router
- React
- TypeScript
- Custom CSS
- Lucide React icons
- Browser `localStorage`

No database, backend, authentication, Tailwind, AI API, LLM API, or chatbot service is required.

### Requirements

- Node.js 18.18 or newer
- npm 9 or newer
- A modern browser with `localStorage` support

### Installation

```bash
cd talkui
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If port 3000 is occupied, Next.js may use another port such as 3001.

### Production build

```bash
npm run build
npm start
```

Run the production build before user testing to detect missing imports, TypeScript errors, invalid component references, and client/server component problems.

### Scripts

```bash
npm run dev     # Start the development server
npm run build   # Create a production build
npm start       # Run the production server
npm run lint    # Run linting when configured
```

## Project structure

```text
talkui/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── demo/
│   ├── dialogue/
│   ├── experiment/
│   ├── feedback/
│   ├── layout/
│   ├── navigation/
│   └── settings/
├── context/
│   ├── ExperimentProvider.tsx
│   └── TalkProvider.tsx
├── hooks/
│   └── useTalk.ts
├── lib/
│   ├── dialogue/
│   │   ├── engine.ts
│   │   ├── intents.ts
│   │   ├── messages.ts
│   │   └── personalities.ts
│   ├── experiment.ts
│   └── storage.ts
├── types/
│   └── dialogue.ts
├── public/
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

Exact component names may evolve, but dialogue, experiment logic, storage, and presentation should remain separated.

## Extending TalkUI

### Add a dialogue intent

1. Add the intent type in `types/dialogue.ts` or the project’s intent type file.
2. Classify its behavior in `lib/dialogue/intents.ts`.
3. Add predefined wording for every personality in `lib/dialogue/messages.ts`.
4. Trigger it from a client component with `speak("your-intent")`.

Example message entry:

```ts
"archive-success": {
  friendly: ["Done. The project is safely archived."],
  professional: ["The project has been archived."],
  sciFi: ["Archive sequence complete."],
  minimal: ["Project archived."],
}
```

New messages should be short, clear, accurate, non-deceptive, predefined, and consistent with visible state. Never claim success before an operation succeeds or imply that AI understands the participant.

### Use dialogue in a component

```tsx
"use client";

import { useTalk } from "@/hooks/useTalk";

export function SaveButton() {
  const { speak } = useTalk();

  return (
    <button type="button" onClick={() => speak("save-success")}>
      Save changes
    </button>
  );
}
```

### Add an experiment task

A task should contain a stable ID, order, label, instruction, destination, and completion condition:

```ts
{
  id: "archive-project",
  label: "Archive a project",
  instruction: "Open Projects and archive one demo project.",
  destination: "projects",
}
```

Mark it complete only when the required action succeeds:

```tsx
const { completeTask } = useExperiment();

completeTask("archive-project");
speak("archive-success");
```

## Responsive behavior

### Desktop

- Left sidebar navigation
- Main content area
- Bottom-right dialogue panel
- Experiment status rendered inside the main content width

### Mobile

- Bottom navigation
- Main content above navigation
- Dialogue panel above bottom navigation
- Single-column cards and forms
- Touch-friendly controls with no horizontal overflow

Test widths around 320, 375, 390, 430, and 768 pixels.

## Accessibility

TalkUI aims to support:

- Semantic HTML
- Keyboard-accessible controls
- Visible focus indicators
- Accessible contrast
- Touch-friendly targets
- Screen-reader announcements
- Reduced-motion preferences
- Manual dialogue dismissal
- Feedback that does not rely only on animation or dialogue

Use `aria-live="polite"` for routine dialogue and `aria-live="assertive"` for warnings and errors. Respect `prefers-reduced-motion`, and ensure the dialogue panel never blocks important controls.

## Research procedure

### Recommended first round

Test with approximately 5–10 participants. This is useful for finding recurring usability problems, but it is not enough for strong population-level or causal claims.

### Before each session

1. Reset demo memory.
2. Confirm the introduction appears.
3. Confirm the intended condition.
4. Test all seven tasks.
5. Verify feedback submission and JSON export.
6. Check desktop or mobile layout on the testing device.
7. Avoid explaining which condition the participant should prefer.

### Neutral participant instruction

> This prototype explores how short interface messages affect the experience of using software. Complete the tasks in order and react naturally. There are no correct opinions. Please mention anything helpful, confusing, slow, distracting, or unnecessary.

### During the session

Ask participants to think aloud. Observe hesitation, confusion, positive surprise, ignored messages, waiting for typing, stale dialogue, difficulty finding the next task, and reactions to Silent mode.

Avoid defending the design, leading participants toward positive answers, completing tasks for them, or interpreting silence as approval.

### Follow-up questions

- What did you think the messages were doing?
- When did the dialogue help or interrupt you?
- Which message felt most natural or unnecessary?
- Did any message arrive after you moved on?
- Did you wait for the typing animation?
- Did the interface feel more understandable?
- Did it feel human or simply conversational?
- Which mode and personality would you choose?
- Where would this pattern be useful or inappropriate?
- Would the experience change after daily use?

### What to observe

- Whether participants notice the dialogue panel
- Whether dialogue is useful mainly for warnings or confirmations
- Whether messages become stale
- Whether typing causes users to wait
- Whether personality wording feels artificial
- Whether Silent mode feels faster but less expressive
- Whether participants confuse TalkUI with AI
- Whether they want dialogue only for risky actions

### Interpreting results

Combine ratings, written comments, task completion, and observation. TalkUI v0.1 produces exploratory usability evidence and hypotheses; it does not prove that dialogue causes software to feel more human.

Potential confounds include small convenience samples, novelty effects, fixed condition order, researcher influence, self-reporting, device differences, and simulated actions.

## Troubleshooting

### The page is unstyled

Confirm `app/layout.tsx` imports the stylesheet:

```tsx
import "./globals.css";
```

Ensure new CSS was not accidentally placed inside an unrelated media query.

### Buttons cannot be clicked

Inspect overlapping fixed or absolute elements, large decorative pseudo-elements, and high `z-index` values. Decorative layers should normally use:

```css
pointer-events: none;
```

Also confirm the button is not disabled by experiment-progress logic.

### Feedback cannot be submitted

Confirm all required ratings and comparison questions are answered. Do not unnecessarily disable submission for incomplete tasks; an unfinished participant’s feedback can still be valuable if completion count is recorded.

### Notifications are blank

Check the component import, navigation ID, and active-section comparison. Use `"notifications"` consistently rather than mixing singular and plural names.

### Settings opens the wrong page

Do not depend on a hard-coded navigation array index. Find the item by ID:

```ts
navItems.find((item) => item.id === "settings");
```

### Dialogue refers to an old page

Cancel the previous navigation timeout, discard stale navigation messages, prioritize the latest destination, and keep transition delays short.

### Progress appears behind the sidebar

Render the status inside the main content:

```tsx
<main className="main-content">
  <ExperimentStatus />
  {/* Current section */}
</main>
```

### Changes do not appear

Restart the development server and hard-refresh. If necessary, remove only Next.js’s generated cache:

```bash
rm -rf .next
npm run dev
```

### Progress is stuck

Export important feedback, then use the reset-memory control or clear the site’s local storage in browser developer tools.

### Production build fails

Run `npm run build` and fix the first error first. Common causes are missing imports, incorrect filename casing, browser APIs during server rendering, hooks outside client components, or mismatched intent types.

## Limitations and future work

### Current limitations

- Feedback remains local until manually exported
- No database or researcher dashboard
- No authentication or automatic condition assignment
- No analytics or automatic task-time measurement
- Simulated rather than real product actions
- No reliable measurement of whether a participant read a message
- Local data can be lost when storage is cleared
- Results may be influenced by novelty and testing order

### Possible future work

- Random condition assignment and counterbalancing
- Message exposure and task-time measurements
- Anonymous feedback import and research dashboard
- CSV export
- Per-intent dialogue controls
- Larger predefined dialogue libraries
- More warning and error scenarios
- Long-term-use studies
- Comparison with standard toast notifications
- Testing in education, banking, productivity, healthcare, and creative tools

Future additions should respond to evidence from v0.1 instead of expanding the prototype without a clear research need.

## Research principles

TalkUI should remain transparent, deterministic, non-deceptive, privacy-conscious, easy to disable, understandable without dialogue, and clear that it does not use AI.

The interface should never pretend to understand more than it actually does.

## Author and copyright

**Author:** Niraj  
**Project:** TalkUI v0.1  
**Status:** Private research prototype

Copyright © 2026 Niraj. All rights reserved.

This source code, interface design, documentation, dialogue content, research materials, and associated project assets are proprietary. No permission is granted to copy, reproduce, modify, publish, distribute, sublicense, sell, host, or create derivative works from any part of this project without prior written permission from the author.

The prototype may be used by invited participants solely for evaluation and research feedback. Access to the project or participation in a test does not transfer ownership or grant a software license.

This notice reserves rights but is not a substitute for jurisdiction-specific legal advice, formal intellectual-property registration, participant consent documentation, or a separate confidentiality agreement where one is required.

## Version

**TalkUI v0.1 — Research prototype**

Built to study contextual interface dialogue without artificial intelligence.
