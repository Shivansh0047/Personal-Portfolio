import { useState } from 'react';

const links = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

function Nav() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <a href="#hero" onClick={(e) => scrollToSection(e, '#hero')} className="nav-logo mono">
          <span className="accent">&gt;</span> shivansh<span className="muted">.dev</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? '✕' : '☰'}
        </button>

        <nav className={`nav-links${open ? ' nav-links-open' : ''}`} aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="nav-link mono"
            >
              {link.label}
            </a>
          ))}
          <span className="nav-actions">
            <a
              className="btn btn-ghost nav-btn"
              href="https://github.com/Shivansh0047"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="btn btn-primary nav-btn"
              href="https://www.linkedin.com/in/shivansh0047"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </span>
        </nav>
      </div>
    </header>
  );
}

export default Nav;
