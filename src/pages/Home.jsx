// Hero: terminal prompt + name + tagline with "backend AI developer" +
// CTAs. Cursor blink uses React state + CSS .cursor (already in index.css).
import React from 'react';
function Home() {
  const [typed, setTyped] = React.useState('');
  const tagline = 'backend AI developer — building real-world AI products';
  const [cursorVisible, setCursorVisible] = React.useState(true);

  // Typewriter effect
  React.useEffect(() => {
    const interval = setInterval(() => {
      setTyped((prev) => {
        if (prev.length < tagline.length) {
          return prev + tagline.charAt(prev.length);
        }
        return prev;
      });
    }, 80);
    setCursorVisible(true);
    return () => clearInterval(interval);
  }, []);

  // Blink cursor every 500ms
  React.useEffect(() => {
    const timer = setInterval(() => setCursorVisible((v) => !v), 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="page container">
      <p className="mono muted">
        <span className="terminal-arrow" aria-hidden="true"></span> Shivansh Pandey
      </p>

      <h1 className="page-title" style={{ margin: '1rem 0 1rem' }}>
        Shivansh Pandey
      </h1>

      <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
        {typed || 'backend AI developer'} — building real-world AI products
      </p>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <a
          href="#projects"
          className="btn btn-primary"
          style={{ marginRight: '0.5rem' }}
        >
          View Projects
        </a>
        <a
          href="https://drive.google.com/file/d/1H7nD0xNMpEFcgAXDjZ5dMloMjcIb82XZ/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost"
        >
          Résumé
        </a>
      </div>
    </main>
  );
}

export default Home;
