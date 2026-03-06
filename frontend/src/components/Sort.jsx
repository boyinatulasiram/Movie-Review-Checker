import React from "react";
import "./Sort.css";

export default function Sort({ sort, setSort }) {
  return (
    <div className="sort">
      <h3>Sort By</h3>
      <select
        value={sort.sort}
        onChange={(e) => setSort({ ...sort, sort: e.target.value })}
      >
        <option value="rating">Rating</option>
        <option value="year">Year</option>
        <option value="title">Title</option>
      </select>
      <select
        value={sort.order}
        onChange={(e) => setSort({ ...sort, order: e.target.value })}
      >
        <option value="desc">Descending</option>
        <option value="asc">Ascending</option>
      </select>
    </div>
  );
}
