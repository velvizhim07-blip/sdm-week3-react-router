import { NavLink } from "react-router-dom";

export default function Navbar() {
  const navClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <NavLink to="/" className="brand" end>
          <span className="brand-mark">F</span>
          <span>FocusFlow<span className="brand-dot">.</span></span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" className={navClass} end>Home</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/tasks" className={navClass}>Tasks</NavLink>
        </div>
      </nav>
    </header>
  );
}
