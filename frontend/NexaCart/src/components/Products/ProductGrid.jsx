import React from "react";
import { Link } from "react-router-dom";

const ProductGrid = ({
  products = [],
  cols = "lg:grid-cols-4",
}) => {
  if (!products || products.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        No Products Found
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-2 sm:grid-cols-2 ${cols} gap-8`}>
      {products.map((product) => (
        <Link
          key={product._id}
          to={`/product/${product._id}`}
          className="group"
        >
          <div className="overflow-hidden">
            <div className="relative bg-gray-100 overflow-hidden rounded-2xl">
              <img
                src={product.images?.[0]?.url}
                alt={product.images?.[0]?.altText || product.name}
                className="w-full h-[330px] object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-300"></div>
            </div>

            <div className="pt-4 text-center">
              <h3 className="text-gray-900 text-base font-semibold truncate">
                {product.name}
              </h3>

              <p className="mt-2 text-lg font-bold text-blue-950">
                ₹{product.price}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProductGrid;