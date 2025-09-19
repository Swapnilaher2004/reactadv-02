import React, { useContext } from 'react';
import { Appcotext } from '../ContexApp/AppContex';

const Pagination = () => {
  const { page, handlePageChange, totalpages } = useContext(Appcotext);

  return (
    <div className="flex flex-col items-center py-6 space-y-3">
      <div className="flex gap-4">
        {page > 1 && (
          <button
            className="px-4 py-2 rounded-md bg-cyan-600 text-white hover:bg-cyan-700 transition"
            onClick={() => handlePageChange(page - 1)}
          >
            ← Prev
          </button>
        )}
        {page < totalpages && (
          <button
            className="px-4 py-2 rounded-md bg-cyan-600 text-white hover:bg-cyan-700 transition"
            onClick={() => handlePageChange(page + 1)}
          >
            Next →
          </button>
        )}
      </div>
      <div className="text-gray-300">Page {page} of {totalpages}</div>
    </div>
  );
};

export default Pagination;
