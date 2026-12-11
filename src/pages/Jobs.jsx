import { useEffect, useMemo, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Search,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

import FilterSidebar from "../components/FilterSidebar";
import JobCard from "../components/JobCard";
import Loading from "../components/Loading";

import { fetchJobs } from "../services/jobApi";
import sampleJobs from "../data/sampleJobs";

import "./Jobs.css";

function Jobs() {
  const location = useLocation();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const [searchTerm, setSearchTerm] = useState(
    location.state?.keyword || ""
  );

  const [category, setCategory] = useState(
    location.state?.category || ""
  );

  const [jobType, setJobType] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // Load saved jobs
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

  // Fetch jobs and use sample data as fallback
  useEffect(() => {
    let isMounted = true;

    async function loadJobs() {
      setLoading(true);
      setApiError("");

      try {
        const result = await fetchJobs();

        const receivedJobs = Array.isArray(result?.jobs)
          ? result.jobs
          : [];

        // Never display an empty list when sample jobs exist
        const availableJobs =
          receivedJobs.length > 0 ? receivedJobs : sampleJobs;

        if (isMounted) {
          setJobs(availableJobs);

          if (
            result?.error ||
            receivedJobs.length === 0
          ) {
            setApiError(
              "Live job service is unavailable. Showing sample jobs instead."
            );
          }
        }
      } catch (error) {
        console.error("Unable to load jobs:", error);

        if (isMounted) {
          setJobs(sampleJobs);
          setApiError(
            "Unable to connect to the live job service. Showing sample jobs."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadJobs();

    return () => {
      isMounted = false;
    };
  }, []);

  // Save bookmarks in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
      );
    } catch (error) {
      console.error("Unable to save bookmarks:", error);
    }
  }, [savedJobs]);

  // Save or remove a job
  function handleToggleSave(jobId) {
    setSavedJobs((previousJobs) => {
      const alreadySaved = previousJobs.some(
        (job) => String(job.id) === String(jobId)
      );

      if (alreadySaved) {
        return previousJobs.filter(
          (job) => String(job.id) !== String(jobId)
        );
      }

      const selectedJob = jobs.find(
        (job) => String(job.id) === String(jobId)
      );

      if (!selectedJob) return previousJobs;

      return [...previousJobs, selectedJob];
    });
  }

  // Filter and sort jobs
  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    // Keyword search
    if (searchTerm.trim()) {
      const keyword = searchTerm.toLowerCase().trim();

      result = result.filter((job) =>
        [
          job.title,
          job.company_name,
          job.category,
          job.description,
          ...(job.tags || []),
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(keyword)
          )
      );
    }

    // Category filter
    if (category) {
      const selectedCategory = category.toLowerCase();

      result = result.filter((job) => {
        const jobCategory = (job.category || "").toLowerCase();

        // Home page uses "Development" as its category label
        if (selectedCategory === "development") {
          return (
            jobCategory.includes("development") ||
            jobCategory.includes("software")
          );
        }

        return jobCategory === selectedCategory;
      });
    }

    // Employment type filter
    if (jobType) {
      result = result.filter(
        (job) =>
          (job.job_type || "").toLowerCase() ===
          jobType.toLowerCase()
      );
    }

    // Location filter
    if (locationFilter.trim()) {
      const locationKeyword = locationFilter.toLowerCase().trim();

      result = result.filter((job) =>
        (job.candidate_required_location || "")
          .toLowerCase()
          .includes(locationKeyword)
      );
    }

    // Sorting
    if (sortBy === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.publication_date || 0) -
          new Date(a.publication_date || 0)
      );
    } else if (sortBy === "oldest") {
      result.sort(
        (a, b) =>
          new Date(a.publication_date || 0) -
          new Date(b.publication_date || 0)
      );
    } else if (sortBy === "title") {
      result.sort((a, b) =>
        (a.title || "").localeCompare(b.title || "")
      );
    }

    return result;
  }, [
    jobs,
    searchTerm,
    category,
    jobType,
    locationFilter,
    sortBy,
  ]);

  // Reset filters
  function resetFilters() {
    setSearchTerm("");
    setCategory("");
    setJobType("");
    setLocationFilter("");
    setSortBy("newest");
  }

  return (
    <main className="jobs-page">

      {/* Search Header */}
      <section className="jobs-header">
        <div className="page-container">

          <span className="eyebrow">
            EXPLORE OPPORTUNITIES
          </span>

          <h1>Find your next opportunity.</h1>

          <p>
            Discover roles that match your skills,
            interests and career ambitions.
          </p>

          <div className="jobs-search">
            <Search size={20} />

            <input
              type="text"
              placeholder="Search job title, company or skills..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setSearchTerm("");
                }
              }}
            />

            <button
              type="button"
              onClick={() => {
                setSearchTerm(searchTerm.trim());
              }}
            >
              Search Jobs
            </button>

          </div>

        </div>
      </section>

      {/* Jobs Content */}
      <section className="jobs-content page-container">

        <div className="jobs-page-heading">

          <div>
            <span className="eyebrow">
              YOUR CAREER STARTS HERE
            </span>

            <h2>Available positions</h2>

            <p>
              Explore opportunities from companies
              looking for talented people.
            </p>
          </div>

          <div className="jobs-total">
            <BriefcaseBusiness size={18} />
            <span>{filteredJobs.length} Jobs Found</span>
          </div>

        </div>

        <div className="jobs-layout">

          {/* Filter Sidebar */}
          <FilterSidebar
            category={category}
            setCategory={setCategory}
            jobType={jobType}
            setJobType={setJobType}
            location={locationFilter}
            setLocation={setLocationFilter}
            onReset={resetFilters}
          />

          {/* Job Results */}
          <div className="jobs-results">

            <div className="jobs-results-top">

              <span>
                Showing {filteredJobs.length} opportunities
              </span>

              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value)
                }
                aria-label="Sort jobs"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="title">Job title A–Z</option>
              </select>

            </div>

            {loading ? (
              <Loading />
            ) : filteredJobs.length > 0 ? (

              <div className="jobs-list">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSaved={savedJobs.some(
                      (savedJob) =>
                        String(savedJob.id) === String(job.id)
                    )}
                    onToggleSave={handleToggleSave}
                  />
                ))}
              </div>

            ) : (

              <div className="jobs-empty">

                <BriefcaseBusiness size={38} />

                <h3>No jobs found</h3>

                <p>
                  Try changing your search or filters
                  to discover more opportunities.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                >
                  Clear Filters
                </button>

              </div>

            )}

            {!loading && apiError && (
              <div className="jobs-api-notice">
                {apiError}
              </div>
            )}

          </div>

        </div>

        <div className="jobs-attribution">
          Job listings powered by Remotive.

          <Link to="/" aria-label="Return to homepage">
            Back to Home <ArrowUpRight size={14} />
          </Link>
        </div>

      </section>

    </main>
  );
}

export default Jobs;
