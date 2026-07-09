import React from "react";
import MenImage from "../../assets/MenCollections.jpeg";
import WomenImage from "../../assets/WomenCollection.jpeg";

const GenderCollection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">

       {/* Premium Category Heading */}

<div className="text-center mb-2">

  <p className="uppercase tracking-[6px] text-sm font-semibold text-blue-950">
    Premium Collection
  </p>

  <h2 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-950 via-blue-700 to-blue-950 bg-clip-text text-transparent drop-shadow-lg">
    Shop By Category
  </h2>

  <div className="flex items-center justify-center gap-4 mt-5">

    <span className="w-16 h-[2px] bg-blue-950 rounded-full"></span>

    <p className="text-lg md:text-xl font-serif italic font-semibold text-blue-950 drop-shadow-md">
      Explore Your Style
    </p>

    <span className="w-16 h-[2px] bg-blue-950 rounded-full"></span>

  </div>

  <div className="w-24 h-1 bg-blue-950 mx-auto mt-5 rounded-full shadow-md"></div>

</div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Men */}
          <div className="relative h-[550px] rounded-2xl overflow-hidden shadow-xl group">

            <img
              src={MenImage}
              alt="Men Collection"
              className="w-full h-full object-center object-top object-cover transition-all duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
              <div className="p-8 md:p-10">
                <p className="text-blue-300 uppercase tracking-[4px] text-sm mb-2">
                  New Arrival
                </p>

                <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">
                  Men's Collection
                </h2>

                <button
                  onClick={() => console.log("Men Collection")}
                  className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
                >
                  Shop Now
                </button>
              </div>
            </div>
          </div>

          {/* Women */}
          <div className="relative h-[550px] rounded-2xl overflow-hidden shadow-xl group">

            <img
              src={WomenImage}
              alt="Women Collection"
              className="w-full h-full object-center object-top object-cover transition-all duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
              <div className="p-8 md:p-10">
                <p className="text-blue-300 uppercase tracking-[4px] text-sm mb-2">
                  Trending Fashion
                </p>

                <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">
                  Women's Collection
                </h2>

                <button
                  onClick={() => console.log("Women Collection")}
                  className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
                >
                  Shop Now
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GenderCollection;