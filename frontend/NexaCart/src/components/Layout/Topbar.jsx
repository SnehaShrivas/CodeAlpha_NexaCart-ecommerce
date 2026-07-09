import React from "react";
import { TbBrandMeta, TbBrandTelegram } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className="bg-blue-950  text-white border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center md:justify-between py-3">

          {/* Social Icons */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#" className="hover:text-[#3B82F6] transition">
              <TbBrandMeta className="text-xl" />
            </a>

            <a href="#" className="hover:text-[#3B82F6] transition">
              <IoLogoInstagram className="text-xl" />
            </a>

            <a href="#" className="hover:text-[#3B82F6] transition">
              <RiTwitterXLine className="text-xl" />
            </a>

            <a href="#" className="hover:text-[#3B82F6] transition">
              <TbBrandTelegram className="text-xl" />
            </a>
          </div>

          {/* Shipping Text */}
          <div className="text-xs sm:text-sm text-center font-medium">
            🚚 Free Shipping on Orders Above ₹499
          </div>

          {/* Contact */}
          <div className="hidden md:block">
            <a
              href="tel:+911234567890"
              className="text-sm hover:text-[#3B82F6] transition"
            >
              +91 12345 67890
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Topbar;