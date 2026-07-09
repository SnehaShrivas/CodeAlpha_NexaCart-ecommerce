import React from "react";
import MyOrdersPage from "./MyOrdersPage";
import { FiUser, FiMail, FiLogOut } from "react-icons/fi";

const Profile = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white py-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Left Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden sticky top-24">

              {/* Header */}
              <div className="bg-blue-950 h-28 flex items-center justify-center relative">
                <div className="absolute -bottom-10">
                  <div className="w-20 h-20 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center">
                    <FiUser className="text-blue-950 text-4xl" />
                  </div>
                </div>
              </div>

              {/* Profile Info */}
              <div className="pt-14 pb-8 px-6 text-center">
                <h2 className="text-2xl font-bold text-gray-900">
                  John Doe
                </h2>

                <div className="flex items-center justify-center gap-2 mt-3 text-gray-600">
                  <FiMail />
                  <span>john@example.com</span>
                </div>

                <div className="mt-8 border-t border-gray-200 pt-6">
                  <button className="w-full flex items-center justify-center gap-2 bg-blue-950 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl transition-all duration-300">
                    <FiLogOut />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Orders Section */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-6 md:p-8">

              <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
                <div>
                  <h2 className="text-3xl font-bold text-blue-950">
                    My Orders
                  </h2>
                  <p className="text-gray-500 mt-1">
                    Track your recent purchases and order history.
                  </p>
                </div>
              </div>

              <MyOrdersPage />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
