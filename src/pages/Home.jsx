// Hero: terminal prompt + name + tagline + profile photo + CTAs
import React from 'react';
import profile from '../assets/Profile.JPG';

function Home() {
  const [typed, setTyped] = React.useState('');
  const tagline = 'backend AI developer — building real-world AI products';

  // Typewriter effect
  React.useEffect(() => {
    const interval = setInterval(() => {
      setTyped((prev) => {
        if (prev.length < tagline.length) {
          return prev + tagline.charAt(prev.length);
        }
        return prev;
      });
    }, 70);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="page container">
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '2.5rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ flex: '1 1 400px' }}>
          <p className="mono muted" style={{ marginBottom: '0.5rem' }}>
            <span className="terminal-arrow" aria-hidden="true">&gt;</span> whoami
          </p>

          <h1 className="page-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', margin: '0 0 0.75rem' }}>
            Shivansh Pandey
          </h1>

          <p style={{ fontSize: '1.15rem', lineHeight: 1.6, marginBottom: '1.5rem', color: 'var(--fg)' }}>
            {typed || 'backend AI developer'} — building real-world AI products. B.Tech ECE @ IIIT Una (CGPA 9.17).
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a
              href="https://drive.google.com/file/d/1H7nD0xNMpEFcgAXDjZ5dMloMjcIb82XZ/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              Résumé ↗
            </a>
          </div>
        </div>

        <div style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'center' }}>
          <img
            src={profile}
            alt="Shivansh Pandey"
            style={{
              width: '220px',
              height: '220px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid var(--accent)',
              boxShadow: '0 0 30px var(--accent-glow)',
            }}
          />
        </div>
      </div>
    </main>
  );
}

export default Home;
