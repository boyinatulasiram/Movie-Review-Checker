import React from "react";
import "./Table.css";

export default function Table({ movies }) {
  return (
    <div className="table">
      {movies.length === 0 ? (
        <div className="no-movies">No movies found</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <div key={movie._id} className="movie-card">
              <div className="movie-poster">
                {movie.img ? (
                  <img src={movie.img} alt={movie.name} />
                ) : (
                  <span>No Image</span>
                )}
              </div>
              <div className="movie-info">
                <h3 className="movie-title">{movie.name}</h3>
                <div className="movie-details">
                  <div className="movie-rating">{movie.rating}</div>
                  <div className="movie-year">{movie.year}</div>
                </div>
                <div className="movie-genre">{movie.genre?.join(", ")}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
