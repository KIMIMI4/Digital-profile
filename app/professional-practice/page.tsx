import React, { FC } from 'react';

interface Experience {
  role: string;
  company: string;
  period: string;
  summary?: string;
}

const PracticePage: FC = () => {
  const experiences: Experience[] = [
    { role: 'Software Developer Intern', company: 'TechCorp', period: 'Jun 2023 – Sep 2023', summary: 'Built internal dashboards and improved load times by 30%.' },
    { role: 'Freelance Web Developer', company: 'Self-employed', period: '2024 – Present', summary: 'Delivered 6 client sites with focus on performance and accessibility.' },
  ];

  return (
    <section>
      <div className="card">
        <div className="kicker">Professional Practice</div>
        <h2 className="card-title">Experience</h2>
        <p className="muted">Roles where I shipped product and learned to scale solutions.</p>
      </div>

      <div style={{marginTop:20}} className="grid grid-2">
        {experiences.map((exp, i) => (
          <div key={i} className="card">
            <h3 style={{margin:0}}>{exp.role}</h3>
            <p className="muted" style={{margin:'6px 0 0 0'}}>{exp.company} • {exp.period}</p>
            {exp.summary && <p className="muted" style={{marginTop:8}}>{exp.summary}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default PracticePage;



