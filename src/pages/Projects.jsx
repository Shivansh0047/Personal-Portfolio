import React from 'react';
import { projects } from '../data/projects';

function Projects() {
  return (
    <main className="page container">
      <p className="mono muted">
        &gt; projects<span className="cursor" aria-hidden="true" />
      </p>

      <h1 className="page-title">Featured Projects</h1>
      <p className="muted" style={{ marginBottom: '2rem', maxWidth: '700px' }}>
        Here are my flagship AI, agentic, and full-stack systems — ranging from production GitHub apps and workflow orchestrators to published IEEE research.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {projects.map((proj) => (
          <article key={proj.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{proj.title}</h2>
                {proj.live && (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noreferrer"
                    className="tag"
                    style={{ color: 'var(--accent)', borderColor: 'var(--accent)', textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0 }}
                  >
                    {proj.liveLabel || 'Live'} ↗
                  </a>
                )}
              </div>

              <p className="mono accent" style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                {proj.tagline}
              </p>

              <p className="muted" style={{ fontSize: '0.95rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>
                {proj.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                {proj.tech.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', flexWrap: 'wrap' }}>
              {proj.github && (
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                  style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem', whiteSpace: 'nowrap' }}
                >
                  GitHub Repo ↗
                </a>
              )}
              {proj.backend && (
                <a
                  href={proj.backend}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                  style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem', whiteSpace: 'nowrap' }}
                >
                  Backend Repo ↗
                </a>
              )}
              {!proj.github && !proj.backend && proj.live && (
                <a
                  href={proj.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem', whiteSpace: 'nowrap' }}
                >
                  View Publication ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Projects;
