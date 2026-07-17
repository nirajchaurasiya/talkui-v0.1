"use client";

import { PageIntro } from "./ProjectsPage";

export function AboutPage() {
  return (
    <div className="page-stack">
      <PageIntro
        eyebrow="ABOUT THE EXPERIMENT"
        title="About TalkUI"
        copy="An experimental interface exploring whether contextual dialogue can make software feel more understandable, human, and enjoyable."
      />

      <section className="about-grid">
        <article className="about-card about-card--primary">
          <span>THE QUESTION</span>

          <h2>What changes when software acknowledges what the user does?</h2>

          <p>
            Most interfaces silently execute commands. TalkUI tests a different
            interaction model: the interface briefly communicates what is
            happening before, during, or after an action.
          </p>
        </article>

        <article className="about-card">
          <span>NO ARTIFICIAL INTELLIGENCE</span>

          <h2>Every message is predefined.</h2>

          <p>
            TalkUI does not use an LLM, chatbot API, generated response, or
            artificial intelligence. Messages are selected from predefined
            dialogue libraries using deterministic interface states.
          </p>
        </article>

        <article className="about-card">
          <span>HOW IT WORKS</span>

          <h2>Action → Intent → Dialogue</h2>

          <p>
            A user action produces an interface intent. The dialogue engine
            selects an appropriate message based on personality, communication
            mode, and current system state.
          </p>
        </article>

        <article className="about-card">
          <span>CURRENT VERSION</span>

          <h2>TalkUI v0.1</h2>

          <p>
            This version is an exploratory prototype designed to collect early
            feedback. It is not yet evidence that contextual dialogue improves
            usability.
          </p>
        </article>
      </section>

      <section className="about-principle">
        <span>THE DESIGN PRINCIPLE</span>

        <blockquote>
          “The interface should communicate only when its message is more
          valuable than its interruption.”
        </blockquote>

        <p>
          Silence remains an intentional part of TalkUI—not a failure to
          communicate.
        </p>
      </section>
    </div>
  );
}
