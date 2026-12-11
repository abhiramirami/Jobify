import { Link } from "react-router-dom";
import {
  Bookmark,
  MapPin,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

import "./JobCard.css";

function JobCard({ job, isSaved = false, onToggleSave }) {
  // Get the first letter of the company name
  const companyInitial = job.company_name?.charAt(0)?.toUpperCase() || "J";

  // Format job type: full_time → Full Time
  const formattedType =
    job.job_type
      ?.replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase()) ||
    "Not specified";

  // Handle bookmark click
  const handleBookmarkClick = () => {
    if (onToggleSave) {
      onToggleSave(job.id);
    }
  };

  return (
    <article className="job-card">
      {/* Card Header */}
      <div className="job-card-top">
        <div className="company-avatar">
          {companyInitial}
        </div>

        <button
          type="button"
          className={`bookmark-button ${isSaved ? "saved" : ""}`}
          onClick={handleBookmarkClick}
          aria-label={isSaved ? "Remove saved job" : "Save job"}
          aria-pressed={isSaved}
          title={isSaved ? "Remove from saved jobs" : "Save this job"}
        >
          <Bookmark
            size={19}
            fill={isSaved ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Job Information */}
      <div className="job-card-content">
        <span className="job-category">
          {job.category || "General"}
        </span>

        <h3 className="job-title">
          <Link to={`/jobs/${job.id}`}>
            {job.title || "Untitled Position"}
          </Link>
        </h3>

        <p className="company-name">
          {job.company_name || "Company not specified"}
        </p>

        <div className="job-information">
          <span>
            <MapPin size={15} />
            {job.candidate_required_location || "Location not specified"}
          </span>

          <span>
            <BriefcaseBusiness size={15} />
            {formattedType}
          </span>
        </div>

        {/* Skills */}
        <div className="job-tags">
          {(job.tags || []).slice(0, 3).map((tag, index) => (
            <span key={`${job.id}-${tag}-${index}`}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer */}
      <div className="job-card-bottom">
        <div className="job-salary">
          {job.salary || "Salary not disclosed"}
        </div>

        <Link
          to={`/jobs/${job.id}`}
          className="job-details-link"
        >
          View Details
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}

export default JobCard;
