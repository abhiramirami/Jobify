import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Code2,
  Palette,
  BarChart3,
  Megaphone,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Users,
} from "lucide-react";

import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";
import sampleJobs from "../data/sampleJobs";

import "./Home.css";

function Home() {
  const navigate = useNavigate();

  // Load saved jobs from localStorage
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const storedJobs = JSON.parse(
        localStorage.getItem("savedJobs")
      );

      return Array.isArray(storedJobs) ? storedJobs : [];
    } catch {
      return [];
    }
  });

  // Save updated bookmarks to localStorage
  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  // Featured jobs
  const featuredJobs = sampleJobs.filter((job) => job.featured);

  // Toggle bookmark
  const handleToggleSave = (jobId) => {
    setSavedJobs((previousJobs) => {
      const alreadySaved = previousJobs.some(
        (id) => String(id) === String(jobId)
      );

      if (alreadySaved) {
        return previousJobs.filter(
          (id) => String(id) !== String(jobId)
        );
      }

      return [...previousJobs, jobId];
    });
  };

  // Job categories
  const categories = [
    {
      name: "Development",
      count: "Software & IT",
      icon: Code2,
    },
    {
      name: "Design",
      count: "Creative roles",
      icon: Palette,
    },
    {
      name: "Data & Analytics",
      count: "Data-driven jobs",
      icon: BarChart3,
    },
    {
      name: "Marketing",
      count: "Growth & branding",
      icon: Megaphone,
    },
  ];

  // Search functionality
  const handleSearch = (keyword) => {
    navigate("/jobs", {
      state: { keyword },
    });
  };

  // Category navigation
  const handleCategoryClick = (category) => {
    navigate("/jobs", {
      state: { category },
    });
  };

  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="page-container hero-container">

          <div className="hero-content">
            <span className="hero-eyebrow">
              <span className="eyebrow-line"></span>
              YOUR CAREER STARTS HERE
            </span>

            <h1>
              Find work that
              <br />
              <span>moves you forward.</span>
            </h1>

            <p className="hero-description">
              Discover opportunities that match your skills,
              ambitions and the future you want to build.
            </p>

            <SearchBar onSearch={handleSearch} />

            <div className="hero-note">
              <Users size={17} />
              <span>
                Explore opportunities across different industries.
              </span>
            </div>
          </div>

          <div className="hero-side">
            <div className="hero-side-number">01</div>

            <div className="hero-side-divider"></div>

            <p>
              The right opportunity can change more than
              just your career.
            </p>

            <span>
              START EXPLORING <ArrowUpRight size={15} />
            </span>
          </div>

        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="page-container">

          <div className="section-header">
            <div>
              <span className="section-eyebrow">
                EXPLORE POSSIBILITIES
              </span>

              <h2 className="section-heading">
                Find your field.
              </h2>

              <p className="section-description">
                Start with an area that matches your interests.
              </p>
            </div>

            <button
              className="text-link"
              onClick={() => navigate("/jobs")}
            >
              Explore all jobs <ArrowRight size={17} />
            </button>
          </div>

          <div className="category-grid">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  type="button"
                  className="category-card"
                  key={category.name}
                  onClick={() => handleCategoryClick(category.name)}
                >
                  <div className="category-icon">
                    <Icon size={23} />
                  </div>

                  <div className="category-details">
                    <h3>{category.name}</h3>
                    <p>{category.count}</p>
                  </div>

                  <ArrowUpRight
                    className="category-arrow"
                    size={19}
                  />
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* Featured Jobs */}
      <section className="featured-section">
        <div className="page-container">

          <div className="section-header">
            <div>
              <span className="section-eyebrow">
                HANDPICKED OPPORTUNITIES
              </span>

              <h2 className="section-heading">
                Featured positions.
              </h2>

              <p className="section-description">
                A few opportunities worth taking a closer look at.
              </p>
            </div>

            <button
              className="text-link"
              onClick={() => navigate("/jobs")}
            >
              View all positions <ArrowRight size={17} />
            </button>
          </div>

          <div className="featured-jobs-grid">
            {featuredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={savedJobs.some(
                  (id) => String(id) === String(job.id)
                )}
                onToggleSave={handleToggleSave}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Career Banner */}
      <section className="career-section">
        <div className="page-container">
          <div className="career-banner">

            <div className="career-content">
              <span>YOUR NEXT CHAPTER</span>

              <h2>
                Don't just look for a job.
                <br />
                Find your next opportunity.
              </h2>

              <p>
                Take the next step in your professional journey.
                Your next opportunity might be closer than you think.
              </p>

              <button
                className="career-button"
                onClick={() => navigate("/jobs")}
              >
                Explore opportunities
                <ArrowUpRight size={18} />
              </button>
            </div>

            <div className="career-decoration">
              <BriefcaseBusiness size={100} strokeWidth={0.8} />
              <span>YOUR FUTURE, YOUR MOVE.</span>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;
