function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="mono">
          <span className="accent">&gt;</span> shivansh pandey
          <span className="muted"> · © {new Date().getFullYear()}</span>
        </p>
        <p>
          <a href="https://github.com/Shivansh0047" target="_blank" rel="noreferrer">
            GitHub
          </a>{' '}
          <span className="muted">·</span>{' '}
          <a href="https://www.linkedin.com/in/shivansh0047" target="_blank" rel="noreferrer">
            LinkedIn
          </a>{' '}
          <span className="muted">·</span>{' '}
          <a href="mailto:i.shivansh0047@gmail.com">Email</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
