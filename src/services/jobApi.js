import axios from "axios";
import sampleJobs from "../data/sampleJobs";

const API_URL = "https://remotive.com/api/remote-jobs";

const CACHE_KEY = "jobify_jobs_cache";
const CACHE_DURATION = 6 * 60 * 60 * 1000;

// Format API jobs into Jobify's common structure
function formatJob(job) {
  return {
    id: String(job.id),
    title: job.title || "Untitled Position",
    company_name: job.company_name || "Company not specified",
    company_logo: job.company_logo || "",
    category: job.category || "Other",
    job_type: job.job_type || "",
    candidate_required_location:
      job.candidate_required_location || "Not specified",
    salary: job.salary || "Not disclosed",
    tags: [],
    publication_date: job.publication_date || "",
    description: job.description || "",
    url: job.url || "",
    featured: false,
    source: "Remotive",
  };
}

// Read cached jobs
function getCachedJobs() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);

    if (!cached) return null;

    const parsed = JSON.parse(cached);

    const isFresh =
      Date.now() - parsed.fetchedAt < CACHE_DURATION;

    // Never use an empty cache
    if (
      isFresh &&
      Array.isArray(parsed.jobs) &&
      parsed.jobs.length > 0
    ) {
      return parsed.jobs;
    }

    return null;
  } catch {
    return null;
  }
}

// Store jobs in localStorage
function saveCachedJobs(jobs) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        fetchedAt: Date.now(),
        jobs,
      })
    );
  } catch (error) {
    console.error("Unable to cache jobs:", error);
  }
}

// Fetch jobs from API with sample fallback
export async function fetchJobs() {
  const cachedJobs = getCachedJobs();

  if (cachedJobs && cachedJobs.length > 0) {
    return {
      jobs: cachedJobs,
      source: "cache",
      error: null,
    };
  }

  try {
    const response = await axios.get(API_URL, {
      timeout: 15000,
    });

    const apiJobs = response.data?.jobs;

    if (!Array.isArray(apiJobs) || apiJobs.length === 0) {
      throw new Error("No jobs received from the API.");
    }

    const formattedJobs = apiJobs.map(formatJob);

    saveCachedJobs(formattedJobs);

    return {
      jobs: formattedJobs,
      source: "api",
      error: null,
    };
  } catch (error) {
    console.error("Jobs API request failed:", error);

    return {
      jobs: sampleJobs,
      source: "sample",
      error: error.message || "Unable to fetch jobs.",
    };
  }
}
