// Temporary theme check — replaced by Nav + routed pages next.
// This only exists so the global CSS (colors, fonts, cursor, card, buttons)
// can be eyeballed before real pages are built.
function App() {
  return (
    <main className="container" style={{ padding: '4rem 0' }}>
      <p className="mono muted">
        &gt; whoami<span className="cursor" aria-hidden="true" />
      </p>
      <h1 style={{ fontSize: '2.5rem', margin: '0.5rem 0 1rem' }}>
        Shivansh Pandey
      </h1>
      <p>
        <span className="accent">backend AI developer</span> — building
        real-world AI products.
      </p>

      <div className="card" style={{ marginTop: '2rem', maxWidth: 520 }}>
        <p className="mono muted">card:hover → lift + green glow</p>
        <p style={{ marginTop: '0.5rem' }}>
          B.Tech ECE · CGPA 9.17 · IIIT Una
        </p>
        <p style={{ marginTop: '1rem' }}>
          <span className="tag">Python</span>{' '}
          <span className="tag">LangGraph</span>{' '}
          <span className="tag">FastAPI</span>
        </p>
      </div>

      <p style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem' }}>
        <span className="btn btn-primary">Primary button</span>
        <span className="btn btn-ghost">Ghost button</span>
      </p>
    </main>
  );
}

export default App;
