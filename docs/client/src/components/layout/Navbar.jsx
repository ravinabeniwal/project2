import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand">
          <span className="navbar__mark">LD</span>
          LeadDesk <span className="navbar__mini">Mini</span>
        </Link>
        <nav className="navbar__links">
          <a href="#about">Why us</a>
          <a href="#services">What we do</a>
          <a href="#lead-form" className="btn btn--primary btn--sm">Get a quote</a>
        </nav>
      </div>
    </header>
  );
}
