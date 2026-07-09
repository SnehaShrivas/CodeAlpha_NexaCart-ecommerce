import React, { useState } from "react";
import { Link } from "react-router-dom";
import register from "../assets/register.png";
import { registerUser } from "../redux/slices/authSlice";
import { useDispatch } from "react-redux";

const Register = () => {
     const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();


  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser({name, email, password}));
    
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100 flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">
        
        {/* Left Side */}
        <div className="flex items-center justify-center p-8 md:p-14">
          <form onSubmit={handleSubmit} className="w-full max-w-md">
            <h2 className="text-4xl font-extrabold text-blue-950 mb-2">
              Welcome Back 👋
            </h2>

            <p className="text-gray-500 mb-8 leading-relaxed">
              Sign in to continue shopping your favourite fashion collections
              and enjoy a seamless shopping experience.
            </p>

            <div className="mb-5">
              <label className="block text-sm font-semibold text-blue-950 mb-2">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-700 transition"
              />
            </div>
            <div className="mb-5">
              <label className="block text-sm font-semibold text-blue-950 mb-2">
                Email 
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-700 transition"
              />
            </div>

            <div className="mb-3">
              <label className="block text-sm font-semibold text-blue-950 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-700 transition"
              />
            </div>

            <div className="flex justify-between items-center mb-6 text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="text-blue-700 hover:text-blue-950 font-medium"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-950 hover:bg-blue-800 text-white py-3 rounded-xl font-semibold transition duration-300 shadow-lg"
            >
              Sign Up
            </button>

            <p className="text-center mt-8 text-gray-600">
              Don't have an account?
              <Link
                to="/login"
                className="text-blue-700 font-semibold hover:text-blue-950 ml-2"
              >
                Login
              </Link>
            </p>
          </form>
        </div>

        {/* Right Side */}
        <div className="hidden lg:flex relative items-center justify-center overflow-hidden">
          <img
            src={register}
            alt="Shopping"
            className="absolute inset-0 w-full h-full object-cover scale-105 hover:scale-110 transition duration-700"
          />
         {/* Light overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/45 via-blue-900/25 to-transparent"></div>
          {/* Text */}
          <div className="relative z-10 w-full px-12">
            {/* <div className="max-w-md bg-white/15 backdrop-blur-md rounded-3xl border border-white/30 p-10 shadow-2xl">
              <h2 className="text-4xl font-bold text-white leading-tight mb-5">
                Discover Your <br />
                Perfect Style
              </h2>

              <p className="text-gray-100 text-lg leading-8">
                Explore premium fashion collections, trending outfits and
                exclusive deals crafted to make every shopping experience
                simple, secure and unforgettable.
              </p>

              <div className="flex justify-between mt-10">
                <div>
                  <h3 className="text-3xl font-bold text-white">10K+</h3>
                  <p className="text-blue-100 text-sm">Happy Customers</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-white">500+</h3>
                  <p className="text-blue-100 text-sm">Products</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-white">24/7</h3>
                  <p className="text-blue-100 text-sm">Support</p>
                </div>
              </div>
            </div> */}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Register;