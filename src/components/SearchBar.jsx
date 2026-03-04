import React from "react";

export default function SearchBar({ search, setSearch, handleSearch }) {
  return (
    <div className="input-group shadow-sm">
      <input
        type="text"
        className="form-control"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />
      <button className="btn btn-primary" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}