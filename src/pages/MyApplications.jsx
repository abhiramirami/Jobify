import { useEffect, useState } from "react";
import {
  FileText,
  Plus,
  Trash2,
  BriefcaseBusiness,
  CalendarDays,
} from "lucide-react";

import "./MyApplications.css";

function MyApplications() {
  const [applications, setApplications] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("applications"));
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    jobTitle: "",
    company: "",
    date: new Date().toISOString().split("T")[0],
    status: "Applied",
  });

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newApplication = {
      id: Date.now(),
      ...formData,
    };

    setApplications((previous) => [
      newApplication,
      ...previous,
    ]);

    setFormData({
      jobTitle: "",
      company: "",
      date: new Date().toISOString().split("T")[0],
      status: "Applied",
    });

    setShowForm(false);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (confirmed) {
      setApplications((previous) =>
        previous.filter((application) => application.id !== id)
      );
    }
  };

  const statusCounts = {
    Applied: applications.filter((app) => app.status === "Applied").length,
    "Under Review": applications.filter((app) => app.status === "Under Review").length,
    Interview: applications.filter((app) => app.status === "Interview").length,
    Selected: applications.filter((app) => app.status === "Selected").length,
  };

  return (
    <main className="applications-page">
      <div className="applications-container">

        {/* Page Heading */}
        <section className="applications-header">
          <div>
            <span className="applications-eyebrow">
              YOUR CAREER PROGRESS
            </span>

            <h1>My Applications</h1>

            <p>
              Track your job applications and stay updated on your progress.
            </p>
          </div>

          <button
            type="button"
            className="add-application-button"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={18} />
            Add Application
          </button>
        </section>

        {/* Application Statistics */}
        <section className="application-stats">
          <div className="application-stat-card">
            <FileText size={22} />
            <div>
              <span>Total Applications</span>
              <h2>{applications.length}</h2>
            </div>
          </div>

          <div className="application-stat-card">
            <BriefcaseBusiness size={22} />
            <div>
              <span>Applied</span>
              <h2>{statusCounts.Applied}</h2>
            </div>
          </div>

          <div className="application-stat-card">
            <CalendarDays size={22} />
            <div>
              <span>Interviews</span>
              <h2>{statusCounts.Interview}</h2>
            </div>
          </div>
        </section>

        {/* Add Application Form */}
        {showForm && (
          <section className="application-form-card">
            <h2>Add New Application</h2>

            <form onSubmit={handleSubmit}>
              <div className="application-form-grid">

                <div className="application-field">
                  <label htmlFor="jobTitle">Job Title</label>
                  <input
                    id="jobTitle"
                    name="jobTitle"
                    type="text"
                    placeholder="e.g. Frontend Developer"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="application-field">
                  <label htmlFor="company">Company Name</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Enter company name"
                    value={formData.company}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="application-field">
                  <label htmlFor="date">Application Date</label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="application-field">
                  <label htmlFor="status">Application Status</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Interview">Interview</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Selected">Selected</option>
                  </select>
                </div>

              </div>

              <div className="application-form-actions">
                <button
                  type="button"
                  className="cancel-application-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-application-button"
                >
                  <Plus size={17} />
                  Save Application
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Applications List */}
        <section className="applications-list-section">
          <div className="applications-list-heading">
            <h2>Application History</h2>
            <span>{applications.length} applications</span>
          </div>

          {applications.length > 0 ? (
            <div className="applications-list">
              {applications.map((application) => (
                <article
                  className="application-item"
                  key={application.id}
                >
                  <div className="application-company-icon">
                    <BriefcaseBusiness size={23} />
                  </div>

                  <div className="application-details">
                    <h3>{application.jobTitle}</h3>
                    <p>{application.company}</p>

                    <span className="application-date">
                      <CalendarDays size={14} />
                      {application.date}
                    </span>
                  </div>

                  <div className="application-item-actions">
                    <select
                      className={`application-status ${application.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                      aria-label={`Status for ${application.jobTitle}`}
                      value={application.status}
                      onChange={(e) => {
                        setApplications((previous) =>
                          previous.map((app) =>
                            app.id === application.id
                              ? { ...app, status: e.target.value }
                              : app
                          )
                        );
                      }}
                    >
                      <option value="Applied">Applied</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Interview">Interview</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Selected">Selected</option>
                    </select>

                    <button
                      type="button"
                      className="delete-application-button"
                      onClick={() => handleDelete(application.id)}
                      aria-label={`Delete ${application.jobTitle}`}
                      title="Delete application"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="applications-empty">
              <div className="applications-empty-icon">
                <FileText size={35} />
              </div>

              <h3>No applications yet</h3>

              <p>
                Start tracking your job search by adding your first application.
              </p>

              <button
                type="button"
                onClick={() => setShowForm(true)}
              >
                Add Your First Application
              </button>
            </div>
          )}
        </section>

      </div>
    </main>
  );
}

export default MyApplications;
