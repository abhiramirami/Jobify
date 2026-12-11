import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="page-container">
        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">
                <BriefcaseBusiness size={21} />
              </span>
              jobify<span>.</span>
            </Link>

            <p>
              Connecting people with opportunities.
              Find work that matches your ambitions
              and build the career you want.
            </p>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/jobs">Find Jobs</Link>
            <Link to="/saved-jobs">Saved Jobs</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>

          <div className="footer-column">
            <h3>Account</h3>
            <Link to="/login">Log In</Link>
            <Link to="/register">Create Account</Link>
            <Link to="/profile">My Profile</Link>
            <Link to="/applications">My Applications</Link>
          </div>

          <div className="footer-column footer-social">
            <h3>Stay Connected</h3>

            <p>
              Follow along and stay connected with us.
            </p>

            <div className="social-links">
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                in
              </a>

              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                ◎
              </a>

              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                GH
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Jobify. All rights reserved.</p>

          <a
            href="https://remotive.com/remote-jobs/api"
            target="_blank"
            rel="noreferrer"
          >
            Job data powered by Remotive
            <ArrowUpRight size={14} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
