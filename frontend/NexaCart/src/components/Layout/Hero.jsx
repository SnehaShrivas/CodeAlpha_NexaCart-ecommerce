import React from "react";
import HeroImage from "../../assets/Hero.jpeg"; // apni image ka path yaha lagao

const Hero = () => {
  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      
      {/* Background Image */}
      <img
        src={HeroImage}
        alt="Hero Banner"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6 lg:px-16">
          
          <p className="text-white uppercase tracking-[6px] text-sm md:text-base mb-4">
            NEW COLLECTION
          </p>

          <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-bold leading-none">
            Summer Vibes
          </h1>

          <h1 className="text-blue-500 text-5xl md:text-7xl lg:text-8xl font-bold leading-none mt-2">
            Start Here
          </h1>

          <p className="text-white text-base md:text-lg max-w-xl mt-6 mb-8">
            Discover breathable styles, vibrant looks, and must-have
            essentials for your summer adventures.
          </p>

          {/* Single Button */}
          <button className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300">
            Shop Now
          </button>

        </div>
      </div>
    </section>
  );
};

export default Hero;
