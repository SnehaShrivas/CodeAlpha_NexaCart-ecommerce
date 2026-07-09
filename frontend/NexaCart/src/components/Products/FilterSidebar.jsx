import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const FilterSidebar = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    category: "",
    gender: "",
    color: "",
    size: [],
    material: [],
    brand: [],
    minPrice: 0,
    maxPrice: 100,
  });

  const [priceRange, setPriceRange] = useState([0, 100]);

  // Categories
  const categories = [
    "Top Wear",
    "Bottom Wear",
  ];

  // Colors
  const colors = [
    "Red",
    "Black",
    "Blue",
    "Green",
    "Yellow",
    "Gray",
    "White",
    "Pink",
    "Beige",
    "Navy",
  ];

  // Sizes
  const sizes = [
    "XS",
    "S",
    "M",
    "L",
    "XL",
    "XXL",
  ];

  // Materials
  const materials = [
    "Cotton",
    "Wool",
    "Denim",
    "Polyester",
    "Silk",
    "Linen",
    "Viscose",
    "Fleece",
  ];

  // Brands
  const brands = [
    "Urban Threads",
    "Modern Fit",
    "Street Style",
    "Beach Breeze",
    "Fashionista",
    "ChicStyle",
    "Zara",
  ];

  // Gender
  const genders = [
    "Men",
    "Women",
    "Kids",
  ];

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);

    setFilters({
      category: params.category || "",
      gender: params.gender || "",
      color: params.color || "",
      size: params.size ? params.size.split(",") : [],
      material: params.material ? params.material.split(",") : [],
      brand: params.brand ? params.brand.split(",") : [],
      minPrice: Number(params.minPrice) || 0,
      maxPrice: Number(params.maxPrice) || 100,
    });

    setPriceRange([
      0,
      Number(params.maxPrice) || 100,
    ]);
  }, [searchParams]);

  const updateURLParams = (newFilters) => {
    const params = new URLSearchParams();

    Object.keys(newFilters).forEach((key) => {
      const value = newFilters[key];

      if (Array.isArray(value)) {
        if (value.length > 0) {
          params.set(key, value.join(","));
        }
      } else if (value !== "" && value !== null && value !== undefined) {
        params.set(key, value);
      }
    });

    setSearchParams(params);
    navigate(`?${params.toString()}`);
  };

  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;

    const newFilters = { ...filters };

    if (type === "checkbox") {
      if (checked) {
        newFilters[name] = [...newFilters[name], value];
      } else {
        newFilters[name] = newFilters[name].filter(
          (item) => item !== value
        );
      }
    } else {
      newFilters[name] = value;
    }

    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  const handleColorChange = (color) => {
    const newFilters = {
      ...filters,
      color,
    };

    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  const handlePriceChange = (e) => {
    const newPrice = Number(e.target.value);

    setPriceRange([0, newPrice]);

    const newFilters = {
      ...filters,
      minPrice: 0,
      maxPrice: newPrice,
    };

    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  return (
    <aside className="bg-white rounded-3xl shadow-lg border border-blue-100 p-6">
      <h2 className="text-2xl font-bold text-blue-950 mb-6">
        Filters
      </h2>
{/* Category */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-blue-950 mb-4 border-b border-blue-100 pb-2">
          Category
        </h3>

        {categories.map((category) => (
          <label
            key={category}
            className="flex items-center gap-3 mb-3 cursor-pointer group"
          >
            <input
              type="radio"
              name="category"
              value={category}
              checked={filters.category === category}
              onChange={handleFilterChange}
              className="w-4 h-4 accent-blue-700"
            />

            <span className="text-gray-700 group-hover:text-blue-700 transition">
              {category}
            </span>
          </label>
        ))}
      </div>

      {/* Gender */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-blue-950 mb-4 border-b border-blue-100 pb-2">
          Gender
        </h3>

        {genders.map((gender) => (
          <label
            key={gender}
            className="flex items-center gap-3 mb-3 cursor-pointer group"
          >
            <input
              type="radio"
              name="gender"
              value={gender}
              checked={filters.gender === gender}
              onChange={handleFilterChange}
              className="w-4 h-4 accent-blue-700"
            />

            <span className="text-gray-700 group-hover:text-blue-700 transition">
              {gender}
            </span>
          </label>
        ))}
      </div>

      {/* Colors */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-blue-950 mb-4 border-b border-blue-100 pb-2">
          Colors
        </h3>

        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              title={color}
              onClick={() => handleColorChange(color)}
              style={{ backgroundColor: color.toLowerCase() }}
              className={`w-9 h-9 rounded-full border-2 transition duration-300 hover:scale-110 ${
                filters.color === color
                  ? "border-blue-700 ring-2 ring-blue-300"
                  : "border-gray-300"
              }`}
            />
          ))}
        </div>

        {filters.color && (
          <p className="mt-3 text-sm text-blue-700 font-medium">
            Selected: {filters.color}
          </p>
        )}
      </div>
{/* Size */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-blue-950 mb-4 border-b border-blue-100 pb-2">
          Size
        </h3>

        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <label
              key={size}
              className="flex items-center justify-center cursor-pointer"
            >
              <input
                type="checkbox"
                name="size"
                value={size}
                checked={filters.size.includes(size)}
                onChange={handleFilterChange}
                className="hidden"
              />

              <span
                className={`w-full text-center py-2 rounded-lg border transition-all duration-300 ${
                  filters.size.includes(size)
                    ? "bg-blue-950 text-white border-blue-950"
                    : "bg-white text-gray-700 border-gray-300 hover:border-blue-600 hover:text-blue-700"
                }`}
              >
                {size}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Material */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-blue-950 mb-4 border-b border-blue-100 pb-2">
          Material
        </h3>

        {materials.map((material) => (
          <label
            key={material}
            className="flex items-center gap-3 mb-3 cursor-pointer"
          >
            <input
              type="checkbox"
              name="material"
              value={material}
              checked={filters.material.includes(material)}
              onChange={handleFilterChange}
              className="accent-blue-700"
            />

            <span className="text-gray-700">{material}</span>
          </label>
        ))}
      </div>

      {/* Brand */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-blue-950 mb-4 border-b border-blue-100 pb-2">
          Brand
        </h3>

        {brands.map((brand) => (
          <label
            key={brand}
            className="flex items-center gap-3 mb-3 cursor-pointer"
          >
            <input
              type="checkbox"
              name="brand"
              value={brand}
              checked={filters.brand.includes(brand)}
              onChange={handleFilterChange}
              className="accent-blue-700"
            />

            <span className="text-gray-700">{brand}</span>
          </label>
        ))}
      </div>

      {/* Price Range */}
      <div className="mb-2">
        <h3 className="text-lg font-semibold text-blue-950 mb-4 border-b border-blue-100 pb-2">
          Price Range
        </h3>

        <input
          type="range"
          min="0"
          max="100"
          value={priceRange[1]}
          onChange={handlePriceChange}
          className="w-full accent-blue-700 cursor-pointer"
        />

        <div className="flex justify-between mt-3 text-sm font-medium text-gray-700">
          <span>$0</span>
          <span className="text-blue-950">${priceRange[1]}</span>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;