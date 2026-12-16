// About: education, experience, achievements, and profile photo
import React from 'react';
import { Link } from 'react-router-dom';
import profile from '../assets/Profile.JPG';

function About() {
  return (
    <main className="page container">
      <p className="mono muted">
        &gt; about<span className="cursor" aria-hidden="true" />
      </p>

      <h1 className="page-title">About</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        {/* Left column: Profile photo + basic info */}
        <div>
          <img
            src={profile}
            alt="Shivansh Pandey"
            style={{
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid #a8ff60',
              marginBottom: '1rem',
            }}
          />
          <p style={{ margin: '0.5rem 0 0' }}><strong>Shivansh Pandey</strong></p>
          <p style={{ margin: '0.2rem 0 0', color: '#8a8aa0' }}>
            Lucknow, India
          </p>
        </div>

        {/* Right column: Education & Experience */}
        <div>
          <h3 style={{ marginBottom: '1rem', color: '#a8ff60' }}>Education</h3>
          <p style={{ margin: '0.3rem 0', color: '#8a8aa0' }}>
            <strong>B.Tech in Electronics and Communication Engineering</strong><br />
            Indian Institute of Information Technology Una<br />
            CGPA: 9.17 (2024–Present)
          </p>
          <p style={{ margin: '0.3rem 0', color: '#8a8aa0' }}>
            <strong>Senior Secondary (Class XII), CBSE</strong><br />
            Stella Maris Convent School<br />
            94.2% (2023)
          </p>

          <h3 style={{ marginTop: '1.5rem', marginBottom: '1rem', color: '#a8ff60' }}>Experience</h3>
          <p style={{ margin: '0.3rem 0', color: '#8a8aa0' }}>
            <strong>Research Intern</strong>, IIT Mandi (Remote)<br />
            Dec 2025 – Jun 2026
          </p>
          <p style={{ margin: '0.3rem 0', color: '#8a8aa0' }}>
            Hybrid Weakly Supervised Object Detection framework using EfficientNet-B3,
            16K pseudo-labels, 0.889 mAP@50 and 98% hazard classification accuracy under
            weak supervision. Dual-head YOLOv26s architecture with tier-weighted detection loss.
          </p>
        </div>
      </div>

      <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #2a2a3a' }}>
        <h3 style={{ marginBottom: '1rem', color: '#a8ff60' }}>Achievements</h3>
        <ul style={{ lineHeight: 1.8, color: '#8a8aa0' }}>
          <li><strong>Bronze Medal</strong> for Academic Excellence (2nd Year)</li>
          <li><strong>ICPC</strong>: Institute Rank 3; Global Rank 653 (2025)</li>
          <li><strong>Codeforces</strong>: Specialist (1435)</li>
          <li><strong>LeetCode</strong>: Knight (1912)</li>
          <li><strong>CodeChef</strong>: 3-Star (1701)</li>
          <li>1600+ problems solved across platforms</li>
          <li>
            Leadership: AI/ML Community Head & Advisor (Aavesh Tech Club); CP Expert
            (ACM, IIIT Una); Book Society Head
          </li>
        </ul>
      </div>
    </main>
  );
}

export default About;
