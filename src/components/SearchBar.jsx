import { Search } from "lucide-react";
import { useState } from "react";

import "./SearchBar.css";


function SearchBar({ onSearch }) {
  const [keyword, setKeyword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.(keyword.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <Search size={20} />

        <input
          type="text"
          placeholder="Job title, skill or company"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
      </div>

      <button type="submit" className="search-button">
        Search Jobs
      </button>
    </form>
  );
}

export default SearchBar;

