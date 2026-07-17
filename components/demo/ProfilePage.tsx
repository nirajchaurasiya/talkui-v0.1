"use client";

import { Icon } from "@/components/navigation/Icon";
import { useTalk } from "@/hooks/useTalk";
import { PageIntro } from "./ProjectsPage";
import { useExperiment } from "@/context/ExperimentProvider";
export function ProfilePage() {
  const { speak } = useTalk();
  const { markTask } = useExperiment();
  return (
    <div className="page-stack">
      <PageIntro
        eyebrow="IDENTITY PANEL"
        title="Profile"
        copy="A fictional profile used only to demonstrate contextual interface responses."
      />
      <section className="profile-layout">
        <article className="profile-card">
          <div className="profile-cover">
            <span />
            <span />
          </div>
          <div className="profile-avatar">
            MC
            <span />
          </div>
          <div className="profile-main">
            <span>DEMO USER</span>
            <h2>Maya Chen</h2>
            <p>
              Product designer exploring calmer, more understandable software
              experiences.
            </p>
            <div className="profile-meta">
              <div>
                <strong>12</strong>
                <span>Projects</span>
              </div>
              <div>
                <strong>28</strong>
                <span>Experiments</span>
              </div>
              <div>
                <strong>4</strong>
                <span>Teams</span>
              </div>
            </div>
          </div>
        </article>
        <article className="details-card">
          <div className="card-title-row">
            <div>
              <span>PROFILE DETAILS</span>
              <h2>What the demo knows</h2>
            </div>
            <span className="local-pill">Local only</span>
          </div>
          <dl>
            <div>
              <dt>Role</dt>
              <dd>Product designer</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Toronto, Canada</dd>
            </div>
            <div>
              <dt>Preference</dt>
              <dd>Clear, low-friction feedback</dd>
            </div>
            <div>
              <dt>Current study</dt>
              <dd>Contextual interface dialogue</dd>
            </div>
          </dl>
          <button
            className="button button--primary"
            onClick={() => {
              speak("save-success");
              markTask("profile");
            }}
          >
            <Icon name="save" size={17} /> Save profile
          </button>
        </article>
      </section>
      <section className="privacy-note">
        <strong>No personal data is collected.</strong>
        <p>
          This fictional profile exists only inside the prototype. TalkUI stores
          preferences and research feedback locally on your device.
        </p>
      </section>
    </div>
  );
}
