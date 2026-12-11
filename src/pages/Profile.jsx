import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  Save,
  FileText,
} from "lucide-react";

import "./Profile.css";

const initialProfile = {
  name: "",
  email: "",
  phone: "",
  title: "",
  location: "",
  skills: "",
  bio: "",
};

function Profile() {
  const [profile, setProfile] = useState(() => {
    try {
      const savedProfile = JSON.parse(
        localStorage.getItem("jobify_profile")
      );

      return { ...initialProfile, ...savedProfile };
    } catch {
      return initialProfile;
    }
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("jobify_profile", JSON.stringify(profile));
    setMessage("Your profile has been saved successfully.");
  };

  return (
    <main className="profile-page">
      <div className="profile-container">

        {/* Page Heading */}
        <div className="profile-heading">
          <span>YOUR ACCOUNT</span>
          <h1>My Profile</h1>
          <p>Manage your personal and professional information.</p>
        </div>

        {/* Profile Card */}
        <section className="profile-card">

          <div className="profile-card-header">
            <div className="profile-avatar">
              <UserRound size={35} />
            </div>

            <div>
              <h2>{profile.name || "Your Name"}</h2>
              <p>{profile.title || "Add your professional title"}</p>
            </div>
          </div>

          <div className="profile-divider"></div>

          <form onSubmit={handleSubmit}>

            <h3 className="profile-form-heading">
              <UserRound size={19} />
              Personal Information
            </h3>

            <div className="profile-form-grid">

              <div className="profile-field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={profile.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={profile.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={profile.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="location">Location</label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="City, Country"
                  value={profile.location}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="profile-divider"></div>

            <h3 className="profile-form-heading">
              <BriefcaseBusiness size={19} />
              Professional Information
            </h3>

            <div className="profile-form-grid">

              <div className="profile-field">
                <label htmlFor="title">Professional Title</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="e.g. Frontend Developer"
                  value={profile.title}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="skills">Skills</label>
                <input
                  id="skills"
                  name="skills"
                  type="text"
                  placeholder="React, JavaScript, Python"
                  value={profile.skills}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field profile-full-width">
                <label htmlFor="bio">About Me</label>
                <textarea
                  id="bio"
                  name="bio"
                  rows="5"
                  placeholder="Write a short professional introduction..."
                  value={profile.bio}
                  onChange={handleChange}
                />
              </div>

            </div>

            {message && (
              <p className="profile-success" role="status">
                {message}
              </p>
            )}

            <div className="profile-form-footer">
              <button type="submit" className="profile-save-button">
                <Save size={18} />
                Save Profile
              </button>
            </div>

          </form>
        </section>

        {/* Profile Information */}
        <div className="profile-note">
          <FileText size={19} />
          <p>
            Your profile information is stored in this browser.
            Backend account synchronization is not connected yet.
          </p>
        </div>

      </div>
    </main>
  );
}

export default Profile;
