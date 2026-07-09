import React, { useState } from "react";

// Kids Images
import Kids1 from "../../assets/kids1.jpeg";
import Kids2 from "../../assets/kids2.jpeg";
import Kids3 from "../../assets/kids3.jpeg";
import Kids4 from "../../assets/kids4.jpeg";
import Kids5 from "../../assets/kids5.jpeg";
import Kids6 from "../../assets/kids6.jpeg";
import Kids7 from "../../assets/kids7.jpeg";
import Kids8 from "../../assets/kids8.jpeg";
import Kids9 from "../../assets/kids9.jpeg";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const KidsCollection = () => {
  const products = [
    {
      id: 1,
      image: Kids1,
      title: "Stylish Denim Jacket",
      price: 999,
      oldPrice: 1499,
      rating: 4.8,
      discount: "-33%",
    },
    {
      id: 2,
      image: Kids2,
      title: "Cute Princess Dress",
      price: 1299,
      oldPrice: 1899,
      rating: 4.7,
      discount: "-32%",
    },
    {
      id: 3,
      image: Kids3,
      title: "Baby Winter Hoodie",
      price: 1499,
      oldPrice: 2299,
      rating: 4.9,
      discount: "-35%",
    },
    {
      id: 4,
      image: Kids4,
      title: "Premium Kids Wear",
      price: 1199,
      oldPrice: 1699,
      rating: 4.6,
      discount: "-29%",
    },
    {
      id: 5,
      image: Kids5,
      title: "Boys Casual Shirt",
      price: 899,
      oldPrice: 1299,
      rating: 4.8,
      discount: "-30%",
    },
    {
      id: 6,
      image: Kids6,
      title: "Girls Floral Dress",
      price: 1399,
      oldPrice: 1999,
      rating: 4.9,
      discount: "-34%",
    },
    {
      id: 7,
      image: Kids7,
      title: "Party Wear Suit",
      price: 1699,
      oldPrice: 2499,
      rating: 4.8,
      discount: "-31%",
    },
    {
      id: 8,
      image: Kids8,
      title: "Soft Cotton Set",
      price: 1099,
      oldPrice: 1599,
      rating: 4.7,
      discount: "-28%",
    },
    {
      id: 9,
      image: Kids9,
      title: "Trendy Kids Outfit",
      price: 1499,
      oldPrice: 2199,
      rating: 4.9,
      discount: "-36%",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-0.5">
  <p className="uppercase tracking-[6px] text-sm font-semibold text-blue-950">
    NEW ARRIVALS
  </p>

  <h2 className="mt-3 text-4xl md:text-6xl font-extrabold text-blue-950 tracking-tight">
    Kids Collection
  </h2>

  <div className="flex items-center justify-center gap-4 mt-5">
    <span className="w-16 h-[1.5px] bg-blue-950"></span>

    <h3 className="text-xl md:text-2xl font-serif italic font-semibold bg-gradient-to-r from-blue-950 via-blue-700 to-blue-950 bg-clip-text text-transparent animate-pulse">
      Premium Kids Collection
    </h3>

    <span className="w-16 h-[1.5px] bg-blue-950"></span>
  </div>

  <div className="w-24 h-1 bg-blue-950 mx-auto mt-5 rounded-full"></div>
</div>

        {/* Slider Buttons */}
        <div className="flex justify-end gap-3 mb-8">

          <button
            onClick={() =>
              setCurrentIndex((prev) =>
                prev === 0 ? products.length - 4 : prev - 1
              )
            }
            className="w-12 h-12 rounded-full bg-blue-950 text-white flex items-center justify-center hover:bg-blue-700 duration-300 shadow-lg"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={() =>
              setCurrentIndex((prev) =>
                prev >= products.length - 4 ? 0 : prev + 1
              )
            }
            className="w-12 h-12 rounded-full bg-blue-950 text-white flex items-center justify-center hover:bg-blue-700 duration-300 shadow-lg"
          >
            <ChevronRight size={22} />
          </button>

        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

          {products
            .slice(currentIndex, currentIndex + 4)
            .map((item) => (

              <div
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl duration-500"
              >

                {/* Image */}
                <div className="relative overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[250px] object-cover group-hover:scale-110 duration-500"
                  />

                  <span className="absolute top-4 right-4 bg-blue-950 text-white text-sm px-3 py-1 rounded-full font-semibold">
                    {item.discount}
                  </span>

                </div>

                {/* Content */}
                <div className="p-5">

                  <h3 className="text-[22px] font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-1 mt-3 w-fit bg-green-600 text-white text-sm px-2 py-1 rounded">

                    <Star size={14} fill="white" />

                    {item.rating}

                  </div>

                  <div className="flex items-center gap-3 mt-5">

                    <span className="text-3xl font-bold text-blue-950">
                      ₹{item.price}
                    </span>

                    <span className="text-gray-400 line-through text-lg">
                      ₹{item.oldPrice}
                    </span>

                  </div>

                  <button className="mt-6 w-full bg-blue-950 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold duration-300">
                    Shop Now
                  </button>

                </div>

              </div>

            ))}

            </div>
          </div>
    </section>
  );
};

export default KidsCollection;