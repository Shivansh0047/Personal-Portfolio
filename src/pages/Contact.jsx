import React from 'react';
import { email, githubUrl, linkedinUrl, resumeUrl } from '../data/links';

function Contact() {
  return (
    <main className="page container" style={{ maxWidth: '700px' }}>
      <p className="mono muted">
        &gt; contact<span className="cursor" aria-hidden="true" />
      </p>

      <h1 className="page-title">Get In Touch</h1>
      <p className="muted" style={{ marginBottom: '2rem', lineHeight: 1.6 }}>
        I'm actively looking for full-time roles, internships, and collaborative research opportunities in AI, agents, and backend systems. Let's connect!
      </p>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Direct Email</h2>
            <p className="mono accent" style={{ fontSize: '0.95rem' }}>{email}</p>
          </div>
          <a href={`mailto:${email}`} className="btn btn-primary" style={{ fontSize: '0.9rem' }}>
            Send Email
          </a>
        </div>

        <hr style={{ borderColor: 'var(--border)', borderStyle: 'solid', borderWidth: '1px 0 0 0' }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Professional Network</h2>
            <p className="muted" style={{ fontSize: '0.9rem' }}>LinkedIn & GitHub</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <a href={linkedinUrl} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ fontSize: '0.9rem' }}>
              LinkedIn ↗
            </a>
            <a href={githubUrl} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ fontSize: '0.9rem' }}>
              GitHub ↗
            </a>
          </div>
        </div>

        <hr style={{ borderColor: 'var(--border)', borderStyle: 'solid', borderWidth: '1px 0 0 0' }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Résumé</h2>
            <p className="muted" style={{ fontSize: '0.9rem' }}>View or download full CV (PDF)</p>
          </div>
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: '0.9rem' }}>
            View Résumé ↗
          </a>
        </div>
      </div>
    </main>
  );
}

export default Contact;
