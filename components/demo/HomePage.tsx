"use client";

import { ActionDemos } from "./ActionDemos";
import { FeedbackPanel } from "@/components/feedback/FeedbackPanel";
import { useTalk } from "@/hooks/useTalk";

export function HomePage({ onOpenSettings }: { onOpenSettings: () => void }) {
  const { speak, dialogueMode } = useTalk();
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot" /> Live interaction experiment</div>
          <h1>What if software<br /><span>acknowledged you?</span></h1>
          <p>TalkUI explores how short contextual messages change the experience of using an interface—without artificial intelligence.</p>
          <div className="hero-actions">
            <button className="button button--primary" onClick={() => speak("save-success")}>Try an interaction <span>→</span></button>
            <button className="button button--ghost" onClick={onOpenSettings}>Change dialogue mode</button>
          </div>
        </div>
        <div className="hero-demo" aria-label="Example TalkUI conversation">
          <div className="demo-window-bar"><span /><span /><span /><em>Contextual response</em></div>
          <div className="demo-event"><small>YOU</small><p>Clicked “Save changes”</p></div>
          <div className="demo-connector" />
          <div className="demo-response"><span className="mini-orb"><i /><i /><i /></span><div><small>TALKUI</small><p>Done. Your changes are safe.</p></div></div>
          <div className="demo-rule"><span>IF</span> intent = save-success <b>→</b> predefined dialogue</div>
        </div>
      </section>
      <section className="experiment-strip" aria-label="How TalkUI works">
        <div><strong>01</strong><span><b>Your action</b><small>Click, save, navigate</small></span></div><i>→</i>
        <div><strong>02</strong><span><b>State rule</b><small>Detects the intent</small></span></div><i>→</i>
        <div><strong>03</strong><span><b>Short response</b><small>From a fixed library</small></span></div>
      </section>
      <section className="section-block">
        <div className="section-heading"><div><span>THE EXPERIMENT</span><h2>One interface. Three conditions.</h2></div><p>Switch between dialogue levels and notice whether the experience becomes clearer, warmer—or simply more distracting.</p></div>
        <div className="condition-grid">
          {[{name: "Full", copy: "Navigation, actions, confirmations and warnings.", accent: "Every interaction talks"}, {name: "Minimal", copy: "Only confirmations, warnings and errors.", accent: "Talks when it matters"}, {name: "Silent", copy: "The same interface without contextual dialogue.", accent: "Control condition"}].map((condition) => (
            <article key={condition.name} className={dialogueMode === condition.name.toLowerCase() ? "condition-card condition-card--active" : "condition-card"}>
              <span>{condition.accent}</span><h3>{condition.name}</h3><p>{condition.copy}</p>{dialogueMode === condition.name.toLowerCase() && <em>Current mode</em>}
            </article>
          ))}
        </div>
      </section>
      <ActionDemos />
      <FeedbackPanel />
    </div>
  );
}

