import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
  MapPin,
  BriefcaseBusiness,
  Building2,
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Banknote,
  CheckCircle,
} from "lucide-react";

import Loading from "../components/Loading";
import { fetchJobs } from "../services/jobApi";
import sampleJobs from "../data/sampleJobs";

import "./JobDetails.css";

// Convert API HTML descriptions into readable text
function cleanDescription(description) {
  if (!description) return "No description available.";

  return description
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applicationSaved, setApplicationSaved] = useState(false);
  const [applyMessage, setApplyMessage] = useState("");

  // Load job details
  useEffect(() => {
    let isMounted = true;

    async function loadJobDetails() {
      setLoading(true);
      setError("");
      setJob(null);

      const localJob = sampleJobs.find(
        (item) => String(item.id) === String(id)
      );

      if (localJob) {
        if (isMounted) {
          setJob(localJob);
          setLoading(false);
        }
        return;
      }

      try {
        const result = await fetchJobs();

        const apiJobs = Array.isArray(result.jobs)
          ? result.jobs
          : [];

        const selectedJob = apiJobs.find(
          (item) => String(item.id) === String(id)
        );

        if (isMounted) {
          setJob(selectedJob || null);

          if (!selectedJob) {
            setError("This job could not be found.");
          }
        }
      } catch {
        if (isMounted) {
          setError("Unable to load job details.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadJobDetails();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Check whether this job is already in My Applications
  useEffect(() => {
    if (!job) return;

    try {
      const applications = JSON.parse(
        localStorage.getItem("applications")
      ) || [];

      const alreadyApplied = applications.some(
        (application) =>
          String(application.jobId) === String(job.id)
      );

      setApplicationSaved(alreadyApplied);
    } catch {
      setApplicationSaved(false);
    }

    setApplyMessage("");
  }, [job]);

  // Add application to localStorage
  const handleApply = () => {
    if (!job) return;

    try {
      const applications = JSON.parse(
        localStorage.getItem("applications")
      ) || [];

      const alreadyApplied = applications.some(
        (application) =>
          String(application.jobId) === String(job.id)
      );

      if (alreadyApplied) {
        setApplicationSaved(true);
        setApplyMessage("You have already added this job to your applications.");
        return;
      }

      const newApplication = {
        id: Date.now(),
        jobId: job.id,
        jobTitle: job.title,
        company: job.company_name || "Company not specified",
        date: new Date().toISOString().split("T")[0],
        status: "Applied",
      };

      const updatedApplications = [
        newApplication,
        ...applications,
      ];

      localStorage.setItem(
        "applications",
        JSON.stringify(updatedApplications)
      );

      setApplicationSaved(true);
      setApplyMessage(
        "Application added successfully! Visit My Applications to track it."
      );
    } catch {
      setApplyMessage(
        "Unable to save your application. Please try again."
      );
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (!job) {
    return (
      <main className="job-details-page">
        <div className="page-container job-not-found">
          <BriefcaseBusiness size={45} />

          <h2>Job not found</h2>

          <p>
            {error || "This opportunity may no longer be available."}
          </p>

          <Link to="/jobs" className="back-jobs-button">
            <ArrowLeft size={16} />
            Back to Jobs
          </Link>
        </div>
      </main>
    );
  }

  const description = cleanDescription(job.description);
  const tags = Array.isArray(job.tags) ? job.tags : [];

  return (
    <main className="job-details-page">
      <div className="page-container">

        <Link to="/jobs" className="job-back-link">
          <ArrowLeft size={16} />
          Back to all jobs
        </Link>

        <section className="job-details-card">

          {/* Job Header */}
          <div className="job-details-header">

            <div className="job-details-company">
              <div className="job-company-avatar">
                {job.company_logo ? (
                  <img
                    src={job.company_logo}
                    alt={job.company_name || "Company"}
                  />
                ) : (
                  (job.company_name || "J").charAt(0).toUpperCase()
                )}
              </div>

              <div>
                <span className="job-details-category">
                  {job.category || "Other"}
                </span>

                <h1>{job.title}</h1>

                <p>
                  {job.company_name || "Company not specified"}
                </p>
              </div>
            </div>

            <span className="job-details-source">
              {job.source || "Job Listing"}
            </span>

          </div>

          {/* Job Information */}
          <div className="job-details-meta">

            <div>
              <MapPin size={18} />
              <span>
                {job.candidate_required_location || "Not specified"}
              </span>
            </div>

            <div>
              <BriefcaseBusiness size={18} />
              <span>
                {job.job_type || "Not specified"}
              </span>
            </div>

            <div>
              <Building2 size={18} />
              <span>{job.category || "Other"}</span>
            </div>

            <div>
              <Banknote size={18} />
              <span>
                {job.salary || "Salary not disclosed"}
              </span>
            </div>

            <div>
              <CalendarDays size={18} />
              <span>
                {job.publication_date
                  ? new Date(job.publication_date).toLocaleDateString()
                  : "Date not specified"}
              </span>
            </div>

          </div>

          {/* Job Description */}
          <div className="job-details-body">

            <section className="job-description-section">
              <h2>About this position</h2>

              <p className="job-description-text">
                {description}
              </p>
            </section>

            {tags.length > 0 && (
              <section className="job-skills-section">
                <h2>Skills & Technologies</h2>

                <div className="job-detail-tags">
                  {tags.map((tag, index) => (
                    <span key={`${tag}-${index}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* Application Section */}
          <div className="job-details-footer">

            <div>
              <h3>Interested in this opportunity?</h3>

              <p>
                Add this job to your application tracker and
                manage your progress.
              </p>

              {applyMessage && (
                <p
                  className="apply-message"
                  role="status"
                >
                  {applyMessage}
                </p>
              )}
            </div>

            <div className="job-application-actions">

              <button
                type="button"
                onClick={handleApply}
                disabled={applicationSaved}
                className={`apply-job-button ${
                  applicationSaved ? "application-completed" : ""
                }`}
              >
                {applicationSaved ? (
                  <>
                    <CheckCircle size={17} />
                    Added to Applications
                  </>
                ) : (
                  <>
                    Apply Now
                    <ArrowUpRight size={17} />
                  </>
                )}
              </button>

              {job.url ? (
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="original-job-button"
                >
                  View Original Job
                  <ArrowUpRight size={17} />
                </a>
              ) : (
                <span className="job-link-unavailable">
                  Original link unavailable
                </span>
              )}

              <Link
                to="/applications"
                className="track-application-link"
              >
                View My Applications
              </Link>

            </div>

          </div>

        </section>
      </div>
    </main>
  );
}

export default JobDetails;
