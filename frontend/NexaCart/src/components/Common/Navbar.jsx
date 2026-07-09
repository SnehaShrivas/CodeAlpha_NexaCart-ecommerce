import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiBars3BottomRight,
} from "react-icons/hi2";

import Searchbar from "./Searchbar";
import Logo from "../../assets/NexaCart.jpeg";
import CartDrawer from "../Layout/CartDrawer";
import {IoMdClose} from "react-icons/io"
import { ShieldCheck } from "lucide-react";


const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);

  const toggleNavDrawer = () =>{
    setNavDrawerOpen(!navDrawerOpen);
  };
 
  const toggleCartDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center -ml-4">
              <img
                src={Logo}
                alt="NexaCart"
                className="h-12 md:h-14 lg:h-16 w-auto object-contain"
              />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              <Link
                to="/collections/all"
                className="text-sm font-semibold uppercase text-slate-700 hover:text-blue-600 transition"
              >
                Men
              </Link>

              <Link
                to="/women"
                className="text-sm font-semibold uppercase text-slate-700 hover:text-blue-600 transition"
              >
                Women
              </Link>

              <Link
                to="/topwear"
                className="text-sm font-semibold uppercase text-slate-700 hover:text-blue-600 transition"
              >
                Top Wear
              </Link>

              <Link
                to="/bottomwear"
                className="text-sm font-semibold uppercase text-slate-700 hover:text-blue-600 transition"
              >
                Bottom Wear
              </Link>

              <Link
                to="/kids"
                className="text-sm font-semibold uppercase text-slate-700 hover:text-blue-600 transition"
              >
                Kids
              </Link>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">

              {/* Search */}
              <div className="hidden md:block">
                <Searchbar />
              </div>

              {/* Admin */}
              <Link
                 to="/admin"
                 className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-gray-900 to-blue-800 text-white font-semibold text-sm shadow-lg hover:shadow-2xl
             hover:from-emerald-600 hover:to-blue-700 transition-all duration-300 hover:-translate-y-1 active:scale-95">
                 <ShieldCheck size={18} />Admin Panel</Link> 
              {/* User */}
              <Link
                to="/profile"
                className="p-2 rounded-full hover:bg-slate-100 transition"
              >
                <HiOutlineUser className="h-6 w-6 text-slate-700" />
              </Link>

              {/* Cart */}
              <button
                onClick={toggleCartDrawer}
                className="relative p-2 rounded-full hover:bg-slate-100 transition"
              >
                <HiOutlineShoppingBag className="h-6 w-6 text-slate-700" />

                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                  4
                </span>
              </button>

              {/* Mobile Menu */}
              <button onClick={toggleNavDrawer} className="lg:hidden p-2 rounded-full hover:bg-slate-100 transition">
                <HiBars3BottomRight className="h-7 w-7 text-slate-700" />
              </button>

            </div>
          </div>
        </div>
      </nav>

      <CartDrawer
        drawerOpen={drawerOpen}
        toggleCartDrawer={toggleCartDrawer}
      />

      {/* Mobile Navigation */}
     <div className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${navDrawerOpen ? "translate-x-0" : "-translate-x-full"} `}>
     
         <div className="flex justify-end p-4">
            <button onClick={toggleNavDrawer}>
              <IoMdClose className="h-6 w-6 text-gray-600"/>
            </button>
          </div> 
          <div className="p-4">
            <h2 className="text-xl font-semibold mb-4">Menu</h2>
            <nav className="space-y-4">
             <Link to="#" onClick={toggleNavDrawer} className="block text-gray-600 hover:text-black">
                Men
             </Link>

             <Link to="#" onClick={toggleNavDrawer} className="block text-gray-600 hover:text-black">
                Women
             </Link>

             <Link to="#" onClick={toggleNavDrawer} className="block text-gray-600 hover:text-black">
                Top Wear
             </Link>

             <Link to="#" onClick={toggleNavDrawer} className="block text-gray-600 hover:text-black">
                Bottom Wear
             </Link>

             <Link to="#" onClick={toggleNavDrawer} className="block text-gray-600 hover:text-black">
                Kids
             </Link>
               </nav>
            </div>   
     </div>

    </>
  );
};

export default Navbar;