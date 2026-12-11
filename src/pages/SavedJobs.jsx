import { useEffect, useState } from "react";
import { Bookmark, BriefcaseBusiness } from "lucide-react";

import JobCard from "../components/JobCard";
import Loading from "../components/Loading";
import sampleJobs from "../data/sampleJobs";
import { fetchJobs } from "../services/jobApi";

import "./SavedJobs.css";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("savedJobs")) || [];
    } catch {
      return [];
    }
  });

  const [allJobs, setAllJobs] = useState(sampleJobs);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const result = await fetchJobs();

        const combinedJobs = [...sampleJobs, ...(result.jobs || [])];

        // Remove duplicate jobs using their IDs
        const uniqueJobs = Array.from(
          new Map(
            combinedJobs.map((job) => [String(job.id), job])
          ).values()
        );

        setAllJobs(uniqueJobs);
      } catch (error) {
        console.error("Failed to load jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  const savedJobList = allJobs.filter((job) =>
    savedJobs.some((id) => String(id) === String(job.id))
  );

  const handleRemoveJob = (jobId) => {
    setSavedJobs((previousJobs) =>
      previousJobs.filter((id) => String(id) !== String(jobId))
    );
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <main className="saved-jobs-page">
      <section className="saved-jobs-header">
        <div>
          <span className="saved-jobs-label">
            YOUR COLLECTION
          </span>

          <h1>Saved Jobs</h1>

          <p>
            Keep track of the opportunities you want to explore.
          </p>
        </div>

        <div className="saved-jobs-count">
          <Bookmark size={20} />
          <span>{savedJobList.length} Saved</span>
        </div>
      </section>

      <section className="saved-jobs-content">
        {savedJobList.length > 0 ? (
          <>
            <div className="saved-jobs-section-heading">
              <h2>Your Bookmarks</h2>
              <span>{savedJobList.length} opportunities</span>
            </div>

            <div className="saved-jobs-grid">
              {savedJobList.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved={true}
                  onToggleSave={handleRemoveJob}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="saved-jobs-empty">
            <div className="empty-bookmark-icon">
              <BriefcaseBusiness size={34} />
            </div>

            <h2>No saved jobs yet</h2>

            <p>
              You haven't bookmarked any jobs. Explore available
              opportunities and save the ones you like.
            </p>

            <a href="/jobs" className="browse-jobs-button">
              Browse Jobs
            </a>
          </div>
        )}
      </section>
    </main>
  );
}

export default SavedJobs;
