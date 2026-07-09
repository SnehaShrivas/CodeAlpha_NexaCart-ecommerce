import React from "react";
import {
  FaInstagram,
  FaPhoneAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="border-t bg-white py-12">
      <div className="container mx-auto px-4 lg:px-0">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-900">
              Newsletter
            </h3>

            <p className="text-gray-600 mb-3">
              Be the first to hear about new products,
              exclusive events, and online offers.
            </p>

            <p className="text-gray-600 mb-5">
              Sign up and get 10% off your first order.
            </p>

            <form className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 p-3 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-700"
                required
              />

              <button
                type="submit"
                className="bg-blue-900 text-white px-5 rounded-r-md hover:bg-blue-800 transition"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-900">
              Shop
            </h3>

            <ul className="space-y-3 text-gray-600">
              <li className="hover:text-blue-900 cursor-pointer">
                Men's Top Wear
              </li>

              <li className="hover:text-blue-900 cursor-pointer">
                Women's Top Wear
              </li>

              <li className="hover:text-blue-900 cursor-pointer">
                Men's Bottom Wear
              </li>

              <li className="hover:text-blue-900 cursor-pointer">
                Women's Bottom Wear
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-900">
              Support
            </h3>

            <ul className="space-y-3 text-gray-600">
              <li className="hover:text-blue-900 cursor-pointer">
                Contact Us
              </li>

              <li className="hover:text-blue-900 cursor-pointer">
                About Us
              </li>

              <li className="hover:text-blue-900 cursor-pointer">
                FAQs
              </li>

              <li className="hover:text-blue-900 cursor-pointer">
                Features
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-900">
              Follow Us
            </h3>

            <div className="flex gap-4 text-xl mb-6">
              <FaInstagram className="cursor-pointer hover:text-blue-900" />
              <FaXTwitter className="cursor-pointer hover:text-blue-900" />
            </div>

            <p className="text-gray-600 mb-2">
              Call Us
            </p>

            <div className="flex items-center gap-2 font-semibold">
              <FaPhoneAlt />
              <span>0123-456-789</span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="border-t mt-10 pt-6 text-center text-gray-500 text-sm">
          © 2026 NexaCart. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;