import React from "react";
import { IoMdClose } from "react-icons/io";
import CartContents from "../Cart/CartContents";
import { useNavigate } from "react-router-dom";

const CartDrawer = ({ drawerOpen, toggleCartDrawer }) => {
  const navigate = useNavigate();
  const handleCheckout = () => {
    navigate("/checkout");
  }
  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-2/4 lg:w-1/4 h-full bg-white shadow-2xl transform transition-transform duration-300 z-50 flex flex-col ${
        drawerOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-xl font-semibold">Your Cart</h2>

        <button
          onClick={toggleCartDrawer}
          className="p-2 rounded-full hover:bg-gray-100 transition"
        >
          <IoMdClose className="h-6 w-6 text-gray-700" />
        </button>
      </div>

      {/* Cart Content */}
      <div className="flex-grow overflow-y-auto p-4">
        <CartContents />
      </div>

      {/* Footer */}
      <div className="p-4 border-t bg-white">
        <button onClick={handleCheckout} className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
          Checkout
        </button>

        <p className="text-sm text-gray-500 mt-3 text-center">
          Shipping, taxes, and discount codes calculated at checkout.
        </p>
      </div>
    </div>
  );
};

export default CartDrawer;