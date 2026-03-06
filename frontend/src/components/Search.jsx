import React, { useState } from "react";
import "./Search.css";

export default function Search({ setSearch }) {
  const [input, setInput] = useState("");

  const handleSearch = (e) => {
    setInput(e.target.value);
    setSearch(e.target.value);
  };

  return (
    <div className="search">
      <input
        type="text"
        placeholder="Search movies..."
        value={input}
        onChange={handleSearch}
      />
    </div>
  );
}
