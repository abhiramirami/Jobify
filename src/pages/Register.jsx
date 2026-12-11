import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  User,
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";

import "./Register.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (Object.values(formData).some((value) => !value.trim())) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setMessage(
      "Registration form validated successfully. Backend authentication is not connected yet."
    );
  };

  return (
    <main className="register-page">
      <div className="register-card">
        <div className="register-brand">
          <div className="register-logo">
            <BriefcaseBusiness size={25} />
          </div>

          <h1>Create your account</h1>
          <p>Join Jobify and discover your next opportunity.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="register-input-group">
            <label htmlFor="name">Full Name</label>
            <div className="register-input-wrapper">
              <User size={18} />
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="register-input-group">
            <label htmlFor="email">Email Address</label>
            <div className="register-input-wrapper">
              <Mail size={18} />
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="register-input-group">
            <label htmlFor="password">Password</label>
            <div className="register-input-wrapper">
              <Lock size={18} />
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="register-input-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="register-input-wrapper">
              <Lock size={18} />
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>

          {error && (
            <p className="register-error" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="register-success" role="status">
              {message}
            </p>
          )}

          <button type="submit" className="register-submit-button">
            Create Account
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="register-footer">
          Already have an account?
          <Link to="/login">Sign In</Link>
        </div>

        <Link to="/" className="register-back-link">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default Register;
