// About: education, experience, and achievements
import React from 'react';

function About() {
  return (
    <main className="page container">
      <p className="mono muted">
        &gt; about<span className="cursor" aria-hidden="true" />
      </p>

      <h1 className="page-title">About Me</h1>
      <p className="muted" style={{ marginBottom: '2rem', maxWidth: '700px' }}>
        Electronics & Communication Engineering undergraduate at IIIT Una with a strong focus on backend systems, agentic AI, and computer vision research.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {/* Education Card */}
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--accent)' }}>Education</h2>
          <div style={{ marginBottom: '1rem' }}>
            <strong style={{ fontSize: '1.05rem' }}>B.Tech in Electronics & Communication Engineering</strong>
            <p className="muted" style={{ fontSize: '0.9rem' }}>Indian Institute of Information Technology, Una</p>
            <p className="mono accent" style={{ fontSize: '0.85rem', marginTop: '0.2rem' }}>2024 – Present · CGPA: 9.17</p>
          </div>
          <div>
            <strong style={{ fontSize: '1.05rem' }}>Senior Secondary (Class XII), CBSE</strong>
            <p className="muted" style={{ fontSize: '0.9rem' }}>Stella Maris Convent School</p>
            <p className="mono accent" style={{ fontSize: '0.85rem', marginTop: '0.2rem' }}>2023 · 94.2%</p>
          </div>
        </div>

        {/* Experience Card */}
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--accent)' }}>Experience</h2>
          <div>
            <strong style={{ fontSize: '1.05rem' }}>Research Intern</strong>
            <p className="muted" style={{ fontSize: '0.9rem' }}>IIT Mandi (Remote)</p>
            <p className="mono accent" style={{ fontSize: '0.85rem', marginTop: '0.2rem' }}>Dec 2025 – Jun 2026</p>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', lineHeight: 1.6, color: 'var(--muted)' }}>
              Developed Hybrid Weakly Supervised Object Detection (WSOD) framework generating 16K pseudo-labels. Designed dual-head YOLOv26s architecture achieving 0.889 mAP@50 and 98% hazard classification accuracy.
            </p>
          </div>
        </div>
      </div>

      {/* Achievements Card */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--accent)' }}>Achievements & Leadership</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          <div>
            <ul style={{ paddingLeft: '1.2rem', lineHeight: 1.8, color: 'var(--muted)', fontSize: '0.95rem' }}>
              <li><strong>Bronze Medal</strong> for Academic Excellence (2nd Year)</li>
              <li><strong>ICPC Online Round</strong>: Institute Rank 3; Global Rank 653 (2025)</li>
              <li><strong>Codeforces</strong>: Specialist (1435) · <strong>LeetCode</strong>: Knight (1912)</li>
              <li><strong>CodeChef</strong>: 3-Star (1701) · 1600+ problems solved</li>
            </ul>
          </div>
          <div>
            <ul style={{ paddingLeft: '1.2rem', lineHeight: 1.8, color: 'var(--muted)', fontSize: '0.95rem' }}>
              <li><strong>AI/ML Community Head & Advisor</strong>, Aavesh Tech Club (2025–2026)</li>
              <li><strong>CP Expert</strong>, ACM IIIT Una (2026–Present)</li>
              <li><strong>Book Society Head</strong> (2025–Present)</li>
              <li>IEEE Transactions on Industrial Informatics Publication (CSHD-Net)</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

export default About;
