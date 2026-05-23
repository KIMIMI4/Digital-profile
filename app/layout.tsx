import './globals.css';
import React, { ReactNode } from 'react';
import Link from 'next/link';

type Props = { children: ReactNode };

export const metadata = {
  title: 'Benjamin — Portfolio',
  description: 'Portfolio site for Benjamin — about, projects, resume, skills and more.',
};

const Nav: React.FC = () => {
  const items = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/professional-practice', label: 'Practice' },
    { href: '/skills', label: 'Skills' },
    { href: '/education', label: 'Education' },
    { href: '/resume', label: 'Resume' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand">Benjamin</Link>
        <ul className="nav-list">
          {items.map((it) => (
            <li key={it.href}>
              <Link href={it.href} className="nav-link">{it.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en">
      <body>
        <div className="page">
          <header className="header">
            <div className="header-inner">
              <Nav />
            </div>
          </header>

          <main className="container">{children}</main>

          <footer className="footer">
            <div className="footer-inner">
              <p>© {new Date().getFullYear()} Benjamin — Built with TypeScript & Next.js</p>
              <p className="muted">Designed for clarity, accessibility, and performance.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
