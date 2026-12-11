import { Link } from "react-router-dom";
import {
  Bookmark,
  FileText,
  Search,
  UserRound,
  ArrowUpRight,
  BriefcaseBusiness,
} from "lucide-react";

import "./Dashboard.css";

function Dashboard() {
  const savedJobs = (() => {
    try {
      const data = JSON.parse(localStorage.getItem("savedJobs"));
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  })();

  const applications = (() => {
    try {
      const data = JSON.parse(localStorage.getItem("applications"));
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  })();

  const stats = [
    {
      title: "Saved Jobs",
      value: savedJobs.length,
      icon: Bookmark,
      link: "/saved-jobs",
      color: "blue",
    },
    {
      title: "Applications",
      value: applications.length,
      icon: FileText,
      link: "/applications",
      color: "purple",
    },
  ];

  const quickLinks = [
    {
      title: "Find Jobs",
      description: "Explore new career opportunities.",
      icon: Search,
      link: "/jobs",
    },
    {
      title: "Saved Jobs",
      description: "View your bookmarked opportunities.",
      icon: Bookmark,
      link: "/saved-jobs",
    },
    {
      title: "My Applications",
      description: "Keep track of your applications.",
      icon: FileText,
      link: "/applications",
    },
    {
      title: "My Profile",
      description: "View and manage your profile.",
      icon: UserRound,
      link: "/profile",
    },
  ];

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">

        {/* Welcome Section */}
        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-eyebrow">
              YOUR PERSONAL WORKSPACE
            </span>

            <h1>Welcome to your Dashboard.</h1>

            <p>
              Manage your job search and keep your career journey
              organized in one place.
            </p>
          </div>

          <div className="dashboard-welcome-icon">
            <BriefcaseBusiness size={55} />
          </div>
        </section>

        {/* Statistics */}
        <section className="dashboard-stats">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Link
                to={stat.link}
                className="dashboard-stat-card"
                key={stat.title}
              >
                <div className={`dashboard-stat-icon ${stat.color}`}>
                  <Icon size={23} />
                </div>

                <div>
                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                </div>

                <ArrowUpRight className="dashboard-stat-arrow" size={20} />
              </Link>
            );
          })}
        </section>

        {/* Quick Links */}
        <section className="dashboard-quick-section">
          <div className="dashboard-section-heading">
            <div>
              <span>GET STARTED</span>
              <h2>Quick Actions</h2>
            </div>
          </div>

          <div className="dashboard-quick-grid">
            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  to={item.link}
                  className="dashboard-quick-card"
                  key={item.title}
                >
                  <div className="dashboard-quick-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <ArrowUpRight
                    className="dashboard-quick-arrow"
                    size={18}
                  />
                </Link>
              );
            })}
          </div>
        </section>

      </div>
    </main>
  );
}

export default Dashboard;
