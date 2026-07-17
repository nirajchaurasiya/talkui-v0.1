"use client";

import { Icon } from "@/components/navigation/Icon";
import { useTalk } from "@/hooks/useTalk";

const projects = [
  { title: "Adaptive Dashboard", category: "Interface study", progress: 72, color: "violet", members: ["MC", "AR", "JL"], note: "Updated 2 hours ago" },
  { title: "Focus Timer", category: "Behavior experiment", progress: 46, color: "lime", members: ["MC", "SK"], note: "Updated yesterday" },
  { title: "Signal Archive", category: "Systems prototype", progress: 88, color: "orange", members: ["MC", "NO", "EV"], note: "Updated 3 days ago" },
];

export function ProjectsPage() {
  const { speakText } = useTalk();
  return (
    <div className="page-stack">
      <PageIntro eyebrow="ACTIVE SYSTEMS" title="Projects" copy="A familiar workspace for testing whether navigation dialogue adds warmth without reducing clarity." />
      <section className="project-grid" aria-label="Demo projects">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className={`project-visual project-visual--${project.color}`}><span /><span /><span /><strong>{project.progress}%</strong></div>
            <div className="project-card-body"><span>{project.category}</span><h2>{project.title}</h2><p>{project.note}</p><div className="project-progress"><i style={{ width: `${project.progress}%` }} /></div><div className="project-footer"><div className="member-stack">{project.members.map((member) => <em key={member}>{member}</em>)}</div><button aria-label={`Open ${project.title}`} onClick={() => speakText(`Opening ${project.title}.`, "navigation")}><Icon name="arrow" size={18} /></button></div></div>
          </article>
        ))}
      </section>
      <section className="quiet-card"><span><Icon name="spark" /></span><div><h3>Notice the difference</h3><p>Open a project in Full mode, then repeat in Silent mode. Did the message add useful context—or only extra noise?</p></div></section>
    </div>
  );
}

export function PageIntro({ eyebrow, title, copy, action }: { eyebrow: string; title: string; copy: string; action?: React.ReactNode }) {
  return <header className="page-intro"><div><span>{eyebrow}</span><h1>{title}</h1><p>{copy}</p></div>{action}</header>;
}

