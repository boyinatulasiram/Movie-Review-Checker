import React from "react";
import "./Genre.css";

export default function Genre({ filterGenre, genres, setFilterGenre }) {
  const handleGenreToggle = (genre) => {
    if (filterGenre.includes(genre)) {
      setFilterGenre(filterGenre.filter((g) => g !== genre));
    } else {
      setFilterGenre([...filterGenre, genre]);
    }
  };

  return (
    <div className="genre">
      <h3>Filter by Genre</h3>
      {filterGenre.length > 0 && (
        <div className="active-filters">
          <div className="active-filters-title">Active Filters</div>
          <div className="active-filters-count">
            {filterGenre.length} genre{filterGenre.length > 1 ? 's' : ''} selected
          </div>
        </div>
      )}
      <div className="genre-list">
        {genres.map((genre) => (
          <label key={genre}>
            <input
              type="checkbox"
              checked={filterGenre.includes(genre)}
              onChange={() => handleGenreToggle(genre)}
            />
            {genre}
          </label>
        ))}
      </div>
    </div>
  );
}
