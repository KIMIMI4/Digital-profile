import React, { FC } from 'react';

const AboutPage: FC = () => {
  return (
    <section>
      <div className="card">
        <div className="kicker">About</div>
        <h2 className="card-title">Hi — I’m Kimimi</h2>
        <p className="muted">
          I design and build web products that solve real problems. My work sits at the intersection of
          product thinking, front-end engineering, and accessible design.
        </p>
      </div>

      <div style={{marginTop:20}} className="grid grid-2">
        <div className="card">
          <h3 className="card-title">Approach</h3>
          <p className="muted">User-centered design, iterative delivery, measurable outcomes, and clean code.</p>
        </div>
        <div className="card">
          <h3 className="card-title">Values</h3>
          <ul className="muted" style={{margin:0,paddingLeft:18}}>
            <li>Clarity over cleverness</li>
            <li>Accessibility by default</li>
            <li>Small, measurable experiments</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
