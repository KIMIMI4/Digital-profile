import React, { FC } from 'react';
import Link from 'next/link';

interface Project {
  id: string;
  name: string;
  description: string;
  tags?: string[];
  href?: string;
}

const ProjectsPage: FC = () => {
  const projects: Project[] = [
    { id: 'p1', name: 'Portfolio Website', description: 'A fast, accessible portfolio built with Next.js and TypeScript.', tags: ['Next.js','TypeScript','Accessibility'], href: '/projects/portfolio' },
    { id: 'p2', name: 'AI Chatbot', description: 'Conversational assistant prototype with intent routing and analytics.', tags: ['NLP','Node.js'] },
  ];

  return (
    <section>
      <div className="card">
        <div className="kicker">Projects</div>
        <h2 className="card-title">Selected work</h2>
        <p className="muted">Short summaries and links to deeper case studies.</p>
      </div>

      <div style={{marginTop:20}} className="grid grid-2">
        {projects.map(p => (
          <article key={p.id} className="card" aria-labelledby={`proj-${p.id}`}>
            <h3 id={`proj-${p.id}`} style={{margin:0}}>{p.name}</h3>
            <p className="muted" style={{marginTop:8}}>{p.description}</p>
            <div style={{marginTop:12,display:'flex',gap:8,flexWrap:'wrap'}}>
              {(p.tags || []).map(t => <span key={t} className="skill-pill">{t}</span>)}
            </div>
            {p.href && <div style={{marginTop:12}}><Link href={p.href} className="btn btn-ghost">Read case study</Link></div>}
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsPage;
