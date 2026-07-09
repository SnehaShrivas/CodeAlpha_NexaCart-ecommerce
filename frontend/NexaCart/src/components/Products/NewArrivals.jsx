import React, { useRef, useEffect, useState } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import axios from "axios";

const ExploreWomen = () => {
  const scrollRef = useRef(null);

  const [newArrivals, setNewArrivals] = useState([]);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`
        );

        setNewArrivals(response.data);

      } catch (error) {
        console.error(error);
      }
    };

    fetchNewArrivals();
  }, []);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white py-12">

      <div className="container mx-auto px-4">

        {/* Heading */}

        <div className="text-center mb-2">

          <p className="uppercase tracking-[6px] text-sm font-semibold text-blue-950">
            New Arrivals
          </p>

          <h2 className="mt-3 text-4xl md:text-6xl font-extrabold text-blue-950 tracking-tight">
            Elevate Your Style
          </h2>

          <div className="flex items-center justify-center gap-4 mt-5">

            <span className="w-16 h-[1.5px] bg-blue-950"></span>

            <h3 className="text-xl md:text-2xl font-serif italic font-semibold bg-gradient-to-r from-blue-950 via-blue-700 to-blue-950 bg-clip-text text-transparent animate-pulse">
              Women's Collection
            </h3>

            <span className="w-16 h-[1.5px] bg-blue-950"></span>

          </div>

          <div className="w-24 h-1 bg-blue-950 mx-auto mt-5 rounded-full"></div>

        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-3 mb-4">

          <button
            onClick={scrollLeft}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-950 text-white hover:bg-blue-900 transition shadow-md"
          >

            <HiChevronLeft size={22} />

          </button>

          <button
            onClick={scrollRight}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-950 text-white hover:bg-blue-900 transition shadow-md"
          >

            <HiChevronRight size={22} />

          </button>

        </div>

        {/* Products */}

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scroll-smooth pb-4 hide-scrollbar"
        >

          {newArrivals.map((product) => {

            const discount =
              product.discountPrice
                ? Math.round(
                    ((product.price - product.discountPrice) /
                      product.price) *
                      100
                  )
                : 0;

            return (

              <div
                key={product._id}
                className="min-w-[250px] bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >

                {/* Image */}

                <div className="relative">

                  <img
                    src={product.images?.[0]?.url}
                    alt={product.images?. [0]?.altText || product.name}
                    className="w-full h-60 object-cover"
                  />

                  {discount > 0 && (

                    <span className="absolute top-3 right-3 bg-blue-950 text-white text-xs px-3 py-1 rounded-full">

                      -{discount}%

                    </span>

                  )}

                </div>

                {/* Details */}

                <div className="p-4">

                  <h3 className="font-semibold text-gray-900 truncate">
                    {product.name}
                  </h3>

                  <div className="mt-3">

                    <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">

                      ★ {product.rating}

                    </span>

                  </div>

                  <div className="flex items-center gap-2 mt-3">

                    <span className="text-xl font-bold text-blue-950">

                      ₹{product.discountPrice || product.price}

                    </span>

                    {product.discountPrice && (

                      <span className="text-sm text-gray-400 line-through">

                        ₹{product.price}

                      </span>

                    )}

                  </div>

                  {discount > 0 && (

                    <p className="text-green-600 text-sm font-medium mt-1">

                      {discount}% OFF

                    </p>

                  )}

                  <button
                    className="w-full mt-4 py-2 rounded-lg bg-blue-950 text-white font-medium hover:bg-blue-900 transition"
                  >

                    Add To Cart

                  </button>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
};

export default ExploreWomen;