import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value); // send search term to parent
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search by country or city..."
        value={query}
        onChange={handleChange}
        style={{ padding: "8px", width: "300px" }}
      />
    </div>
  );
}

export default SearchBar;