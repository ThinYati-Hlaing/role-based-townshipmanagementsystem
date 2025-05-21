import React from "react";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  perPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPerPageChange: (perPage: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  perPage,
  //   totalItems,
  onPageChange,
  onPerPageChange,
}) => {
  if (totalPages <= 1) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  const perPageOptions = [5, 10, 20, 50];

  return (
    <div className="mt-6 flex flex-wrap items-center justify-end gap-4 px-2 sm:px-4">
      <div className="flex items-center space-x-2 text-sm text-gray-600">
        <select
          className="cursor-pointer rounded border border-gray-100 px-2 py-2 text-sm focus:outline-none"
          value={perPage}
          onChange={(e) => {
            onPerPageChange(Number(e.target.value));
          }}
        >
          {perPageOptions.map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
        <span>Entries per page</span>
      </div>

      <div className="flex items-center space-x-1">
        <button
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
          className="cursor-pointer rounded border border-gray-100 px-3 py-1 text-gray-800 disabled:bg-[color:var(--color-neutral-2)] disabled:text-white"
        >
          {"<"}
        </button>

        {pageNumbers.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`cursor-pointer rounded border px-3 py-1 ${
              page === currentPage
                ? "border-blue-300 font-bold text-blue-300"
                : "border-[color:var(--color-neutral-2)] text-[color:var(--color-neutral-2)]"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="cursor-pointer rounded border border-gray-100 px-3 py-1 text-gray-800 disabled:bg-[color:var(--color-neutral-2)] disabled:text-white"
        >
          {">"}
        </button>
      </div>
    </div>
  );
};

export default Pagination;
