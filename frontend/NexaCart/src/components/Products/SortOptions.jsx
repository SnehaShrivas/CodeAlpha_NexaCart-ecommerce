import React from "react";
import { useSearchParams } from "react-router-dom";

const SortOptions = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleSortChange = (e) => {
    const sortBy = e.target.value;

    const newParams = new URLSearchParams(searchParams);

    if (sortBy) {
      newParams.set("sortBy", sortBy);
    } else {
      newParams.delete("sortBy");
    }

    setSearchParams(newParams);
  };

  return (
    <div className="flex justify-end mb-6">
      <div className="relative w-full sm:w-64">
        <select
          id="sort"
          value={searchParams.get("sortBy") || ""}
          onChange={handleSortChange}
          className="w-full appearance-none rounded-xl border border-blue-200 bg-white px-4 py-3 pr-10 text-sm font-medium text-blue-950 shadow-md transition-all duration-300 outline-none hover:border-blue-500 hover:shadow-lg focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
        >
          <option value="">Sort By</option>
          <option value="priceAsc">Price: Low to High</option>
          <option value="priceDesc">Price: High to Low</option>
          <option value="popularity">Popularity</option>
        </select>

        {/* Custom Arrow */}
        <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-blue-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SortOptions;