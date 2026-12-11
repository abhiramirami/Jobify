import { SlidersHorizontal } from "lucide-react";
import "./FilterSidebar.css";

function FilterSidebar({
  category,
  setCategory,
  jobType,
  setJobType,
  location,
  setLocation,
  onReset,
}) {
  return (
    <aside className="filter-sidebar">

      <div className="filter-heading">
        <h3>Filters</h3>
        <SlidersHorizontal size={18} />
      </div>

      <div className="filter-group">
        <h4>Category</h4>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">All categories</option>
          <option value="Software Development">Software Development</option>
          <option value="Design">Design</option>
          <option value="Marketing">Marketing</option>
          <option value="Data & Analytics">Data & Analytics</option>
        </select>
      </div>

      <div className="filter-group">
        <h4>Employment Type</h4>

        <select
          value={jobType}
          onChange={(event) => setJobType(event.target.value)}
        >
          <option value="">All types</option>
          <option value="full_time">Full Time</option>
          <option value="part_time">Part Time</option>
          <option value="contract">Contract</option>
          <option value="internship">Internship</option>
        </select>
      </div>

      <div className="filter-group">
        <h4>Location</h4>

        <input
          type="text"
          placeholder="Enter location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        />
      </div>

      <button
        type="button"
        className="filter-reset"
        onClick={onReset}
      >
        Clear all filters
      </button>

    </aside>
  );
}

export default FilterSidebar;
