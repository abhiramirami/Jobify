import { Link, NavLink } from "react-router-dom";
import {
  BriefcaseBusiness,
  Bookmark,
  Menu,
  X,
  UserRound,
  FileText,
} from "lucide-react";
import { useState } from "react";

import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Brand Logo */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-icon">
            <BriefcaseBusiness size={21} />
          </span>

          <span>
            jobify<span className="brand-dot">.</span>
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Navigation Links */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>

          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/jobs" onClick={closeMenu}>
            Find Jobs
          </NavLink>

          <NavLink to="/saved-jobs" onClick={closeMenu}>
            <Bookmark size={16} />
            Saved Jobs
          </NavLink>

          <NavLink to="/dashboard" onClick={closeMenu}>
            Dashboard
          </NavLink>

          <NavLink to="/applications" onClick={closeMenu}>
            <FileText size={16} />
            Applications
          </NavLink>

          <NavLink to="/profile" onClick={closeMenu}>
            <UserRound size={16} />
            Profile
          </NavLink>

        </nav>

        {/* Authentication Buttons */}
        <div className="navbar-actions">

          <Link
            to="/login"
            className="login-link"
            onClick={closeMenu}
          >
            Log in
          </Link>

          <Link
            to="/register"
            className="signup-button"
            onClick={closeMenu}
          >
            Get Started
          </Link>

        </div>

      </div>
    </header>
  );
}

export default Navbar;
