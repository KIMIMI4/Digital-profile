import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <section className="hero card" aria-labelledby="home-title">
        <div className="hero-left">
          <div className="kicker">Portfolio</div>
          <h1 id="home-title" className="h1">Kimimi — Product-minded Engineer</h1>
          <p className="lead">
            I build thoughtful web experiences with a focus on clarity, performance, and accessibility.
            Explore my work, background, and how to get in touch.
          </p>
          <div className="cta-row">
            <Link href="/projects" className="btn btn-primary">View Projects</Link>
            <Link href="/contact" className="btn btn-ghost">Contact Me</Link>
          </div>
        </div>

        {/* Quick Links removed */}
      </section>

      <section style={{marginTop:24}} className="grid grid-3">
        <div className="card">
          <h3 className="card-title">Featured Project</h3>
          <p className="muted">A short case study that highlights impact, metrics, and your role.</p>
        </div>
        <div className="card">
          <h3 className="card-title">Latest Writing</h3>
          <p className="muted">Notes on design decisions, engineering trade-offs, and learnings.</p>
        </div>
        <div className="card">
          <h3 className="card-title">Availability</h3>
          <p className="muted">Open to freelance and full-time opportunities. Let’s talk.</p>
        </div>
      </section>
    </div>
  );
}
