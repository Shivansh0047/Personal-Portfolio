// Hero: terminal prompt + name + tagline + live status badge + profile photo + CTAs
import React from 'react';
import profile from '../assets/Profile.JPG';

function Home() {
  const [typed, setTyped] = React.useState('');
  const tagline = 'Engineering production-grade backend systems & end-to-end LLM workflows.';

  // Typewriter effect
  React.useEffect(() => {
    const interval = setInterval(() => {
      setTyped((prev) => {
        if (prev.length < tagline.length) {
          return prev + tagline.charAt(prev.length);
        }
        return prev;
      });
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="page container">
      {/* Live System Status Badge */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.35rem 0.85rem',
          borderRadius: '999px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          fontSize: '0.8rem',
          fontFamily: 'var(--font-mono)',
          marginBottom: '1.5rem',
          color: 'var(--accent)',
        }}
      >
        <span
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: 'var(--accent)',
            boxShadow: '0 0 8px var(--accent)',
            display: 'inline-block',
          }}
        />
        SYS_STATUS: ONLINE · FOCUS: DISTRIBUTED BACKENDS & AGENTIC AI
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '3rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ flex: '1 1 450px' }}>
          <p className="mono muted" style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>
            <span className="terminal-arrow" aria-hidden="true">&gt;</span> shivansh_pandey // backend & ai engineer
          </p>

          <h1 className="page-title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', margin: '0 0 1rem' }}>
            Shivansh Pandey
          </h1>

          <p style={{ fontSize: '1.15rem', lineHeight: 1.6, marginBottom: '1.25rem', color: 'var(--fg)' }}>
            {typed || tagline}
          </p>

          <p className="muted" style={{ fontSize: '0.95rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Fascinated by how massive corporations scale infrastructure and operate complex distributed systems behind the scenes. I build high-performance backend systems and have published peer-reviewed research in IEEE Transactions on Industrial Informatics. B.Tech ECE @ IIIT Una (CGPA 9.17).
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">
              Explore Projects ↗
            </a>
            <a
              href="https://drive.google.com/file/d/1H7nD0xNMpEFcgAXDjZ5dMloMjcIb82XZ/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              View Résumé ↗
            </a>
          </div>
        </div>

        <div style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              padding: '6px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent), var(--border))',
              boxShadow: '0 0 35px var(--accent-soft)',
            }}
          >
            <img
              src={profile}
              alt="Shivansh Pandey"
              style={{
                width: '230px',
                height: '230px',
                borderRadius: '50%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </div>
      </div>

      {/* System Telemetry Bar */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginTop: '3.5rem',
          padding: '1.25rem 1.5rem',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
        }}
      >
        <div>
          <span className="mono muted" style={{ fontSize: '0.75rem', display: 'block' }}>ARCH_CORE</span>
          <strong style={{ fontSize: '0.95rem', color: 'var(--fg)' }}>Distributed Backends & LLM Workflows</strong>
        </div>
        <div>
          <span className="mono muted" style={{ fontSize: '0.75rem', display: 'block' }}>PUBLISHED_RESEARCH</span>
          <strong style={{ fontSize: '0.95rem', color: 'var(--accent)' }}>IEEE Transactions (CSHD-Net)</strong>
        </div>
        <div>
          <span className="mono muted" style={{ fontSize: '0.75rem', display: 'block' }}>PROBLEM_SOLVING</span>
          <strong style={{ fontSize: '0.95rem', color: 'var(--fg)' }}>1600+ LeetCode / CP Problems</strong>
        </div>
      </div>
    </main>
  );
}

export default Home;
