import React from "react";
import { Link } from "react-router-dom";
import featured from "../../assets/features.jpeg";

const FeaturedCollection = () => {
  return (
    <section className="py-8 px-4 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col-reverse lg:flex-row items-center overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-r from-white via-blue-50 to-blue-100">

          {/* Left Content */}
          <div className="lg:w-1/2 p-8 lg:p-14 text-center lg:text-left">

            <span className="inline-block bg-blue-100 text-blue-950 px-4 py-2 rounded-full text-sm font-semibold mb-5">
              Premium Collection
            </span>

            <h2 className="text-4xl lg:text-6xl font-extrabold text-blue-950 leading-tight mb-6">
              Apparel Made For Your
              <span className="block text-blue-600">
                Everyday Life
              </span>
            </h2>

            <p className="text-gray-600 text-lg leading-8 mb-8 max-w-lg">
              Discover premium-quality clothing designed for comfort,
              confidence, and modern style. Elevate your everyday wardrobe
              with timeless fashion crafted for every occasion.
            </p>

            <Link
              to="/collections/all"
              className="inline-flex items-center gap-2 bg-blue-950 hover:bg-blue-800 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Shop Now →
            </Link>

          </div>

          {/* Right Content */}
          <div className="lg:w-1/2 p-6 lg:p-8">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src={featured}
                alt="Featured Collection"
                className="w-full h-[350px] lg:h-[520px] object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;