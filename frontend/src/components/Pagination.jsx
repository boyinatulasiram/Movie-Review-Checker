import React from "react";
import "./Pagination.css";

export default function Pagination({ page, limit, total, setPage }) {
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="pagination">
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Previous
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button onClick={() => setPage(page + 1)} disabled={page === totalPages}>
        Next
      </button>
    </div>
  );
}
