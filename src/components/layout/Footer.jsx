const Footer = () => {
  return (
    <footer className="sx-footer">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <span className="text-muted-sx" style={{ fontSize: '0.8rem' }}>
          © 2026 Sentinel-X AI Unified Surveillance System. Classified — Authorized Personnel Only.
        </span>
        <span className="text-muted-sx" style={{ fontSize: '0.8rem' }}>
          v1.0.0 · Secure Connection · AES-256
        </span>
      </div>
      <style>{`
        .sx-footer {
          padding: 1rem 1.5rem;
          border-top: 1px solid var(--sx-border);
          margin-top: auto;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
