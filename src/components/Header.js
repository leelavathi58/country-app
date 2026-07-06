import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        🌍 Country Explorer
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/countries">Countries</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default Header;
