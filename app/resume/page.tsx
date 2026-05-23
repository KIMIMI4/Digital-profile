import React, { FC } from 'react';

const ResumePage: FC = () => {
  return (
    <section>
      <div className="card">
        <div className="kicker">Resume</div>
        <h2 className="card-title">Resume & Highlights</h2>
        <p className="muted">A concise summary of experience, skills, and education. Download the full PDF below.</p>

        <div style={{marginTop:14,display:'flex',gap:10}}>
          <a className="btn btn-primary" href="/resume.pdf" download>Download PDF</a>
          <a className="btn btn-ghost" href="/resume.pdf" target="_blank" rel="noreferrer">Open PDF</a>
        </div>

        <div style={{marginTop:18}}>
          <h3 style={{margin:'8px 0'}}>Key highlights</h3>
          <ul className="muted" style={{paddingLeft:18}}>
            <li>Built performant web apps used by thousands of users.</li>
            <li>Improved accessibility scores across multiple projects.</li>
            <li>Experience with TypeScript, React, Next.js, Node.js.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ResumePage;
