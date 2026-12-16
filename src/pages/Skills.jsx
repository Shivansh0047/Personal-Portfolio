import React from 'react';
import { skillGroups, csFundamentals, courses } from '../data/skills';
import { codingProfiles } from '../data/links';

function Skills() {
  return (
    <main className="page container">
      <p className="mono muted">
        &gt; skills<span className="cursor" aria-hidden="true" />
      </p>

      <h1 className="page-title">Technical Skills & CP</h1>
      <p className="muted" style={{ marginBottom: '2rem', maxWidth: '700px' }}>
        Core technical stack, machine learning frameworks, generative AI tooling, and competitive programming ratings across platforms.
      </p>

      {/* Competitive Programming Stats */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--accent)' }}>
          Competitive Programming & Problem Solving
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
          }}
        >
          {codingProfiles.map((cp) => (
            <a
              key={cp.name}
              href={cp.url}
              target="_blank"
              rel="noreferrer"
              className="card"
              style={{ textDecoration: 'none', color: 'inherit', display: 'block', textAlign: 'center' }}
            >
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.3rem' }}>{cp.name}</h3>
              <p className="mono accent" style={{ fontSize: '0.9rem' }}>{cp.stat}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Skill Groups */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2.5rem',
        }}
      >
        {skillGroups.map((group) => (
          <div key={group.title} className="card">
            <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--accent)' }}>
              {group.title}
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {group.items.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* CS Fundamentals & Courses */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--accent)' }}>
          Computer Science Fundamentals
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
          {csFundamentals.map((cs) => (
            <span key={cs} className="tag" style={{ borderColor: 'var(--muted)' }}>
              {cs}
            </span>
          ))}
        </div>

        <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--accent)' }}>
          Specializations & Certifications
        </h2>
        <ul style={{ paddingLeft: '1.25rem', color: 'var(--muted)' }}>
          {courses.map((c) => (
            <li key={c.name} style={{ marginBottom: '0.4rem' }}>
              <a href={c.url} target="_blank" rel="noreferrer" style={{ color: 'var(--fg)', textDecoration: 'underline' }}>
                {c.name} ↗
              </a>
            </li>
          ))}
        </ul>
        <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.75rem' }}>
          * Elementary proficiency.
        </p>
      </div>
    </main>
  );
}

export default Skills;
