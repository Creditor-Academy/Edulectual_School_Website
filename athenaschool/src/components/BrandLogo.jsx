import { Link } from "react-router-dom";

const BrandLogo = ({ variant = "header", className = "" }) => (
  <Link
    to="/"
    className={`brand-logo brand-logo-${variant} ${className}`}
    aria-label="Edulectual K12 Home"
  >
    <span className="brand-logo-mark" aria-hidden="true">
      <span className="brand-logo-letter">E</span>
    </span>
    <span className="brand-logo-copy">
      <span className="brand-logo-name">Edulectual K12</span>
      <span className="brand-logo-subtitle">ONLINE SCHOOL</span>
    </span>
  </Link>
);

export default BrandLogo;
