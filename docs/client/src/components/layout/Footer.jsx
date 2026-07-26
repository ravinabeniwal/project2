export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <span className="navbar__mark navbar__mark--footer">LD</span>
          LeadDesk Mini
        </div>
        <p className="footer__tagline">One desk for every inbound lead.</p>
        {/* Required credit line — do not change the wording or remove the link. */}
        <p className="footer__credit">
          <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer">
            Built for Digital Heroes Training Task
          </a>
        </p>
      </div>
    </footer>
  );
}
