// About: education, experience, and achievements with high-signal engineering phrasing
import React from 'react';

function About() {
  return (
    <main className="page container">
      <p className="mono muted">
        &gt; cat ./about_me.log<span className="cursor" aria-hidden="true" />
      </p>

      <h1 className="page-title">System Architecture & Background</h1>
      <p className="muted" style={{ marginBottom: '2rem', maxWidth: '700px' }}>
        A look into my academic foundations, hands-on research in computer vision and weak supervision, and competitive programming pedigree.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {/* Education Card */}
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--accent)' }}>// Education</h2>
          <div style={{ marginBottom: '1rem' }}>
            <strong style={{ fontSize: '1.05rem' }}>B.Tech in Electronics & Communication Engineering</strong>
            <p className="muted" style={{ fontSize: '0.9rem' }}>Indian Institute of Information Technology, Una</p>
            <p className="mono accent" style={{ fontSize: '0.85rem', marginTop: '0.2rem' }}>2024 – Present · CGPA: 9.17 / 10</p>
          </div>
          <div>
            <strong style={{ fontSize: '1.05rem' }}>Senior Secondary (Class XII), CBSE</strong>
            <p className="muted" style={{ fontSize: '0.9rem' }}>Stella Maris Convent School</p>
            <p className="mono accent" style={{ fontSize: '0.85rem', marginTop: '0.2rem' }}>2023 · 94.2%</p>
          </div>
        </div>

        {/* Experience Card */}
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--accent)' }}>// R&D Experience</h2>
          <div>
            <strong style={{ fontSize: '1.05rem' }}>Research Intern</strong>
            <p className="muted" style={{ fontSize: '0.9rem' }}>IIT Mandi (Remote)</p>
            <p className="mono accent" style={{ fontSize: '0.85rem', marginTop: '0.2rem' }}>Dec 2025 – Jun 2026</p>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', lineHeight: 1.6, color: 'var(--muted)' }}>
              Engineered a Hybrid Weakly Supervised Object Detection (WSOD) pipeline eliminating manual bounding boxes and generating 16K pseudo-labels via EfficientNet-B3. Designed a dual-head YOLOv26s architecture achieving 0.889 mAP@50 and 98% hazard classification accuracy.
            </p>
          </div>
        </div>
      </div>

      {/* Achievements Card */}
      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--accent)' }}>// Milestones & Leadership</h2>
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
              <li>Published Author in <em>IEEE Transactions on Industrial Informatics</em> (CSHD-Net)</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

exports = About;
export default About;
