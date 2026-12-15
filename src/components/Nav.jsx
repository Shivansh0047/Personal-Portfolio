import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
];

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo mono" onClick={() => setOpen(false)}>
          <span className="accent">&gt;</span> shivansh<span className="muted">.dev</span>
        </Link>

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
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `nav-link mono${isActive ? ' nav-link-active' : ''}`
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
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
