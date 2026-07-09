import React from "react";
import { RiDeleteBin3Line } from "react-icons/ri";

const CartContents = () => {
  const cartProducts = [
    {
      productId: 1,
      name: "T-Shirt",
      size: "M",
      color: "Black",
      quantity: 1,
      price: 300,
      image: "https://picsum.photos/200?random=1",
    },
    {
      productId: 2,
      name: "Jeans",
      size: "30",
      color: "Black",
      quantity: 1,
      price: 400,
      image: "https://picsum.photos/200?random=2",
    },
    {
      productId: 3,
      name: "Top",
      size: "M",
      color: "Blue",
      quantity: 1,
      price: 250,
      image: "https://picsum.photos/200?random=3",
    },
  ];

  return (
    <div className="space-y-4">
      {cartProducts.map((product) => (
        <div
          key={product.productId}
          className="flex items-start justify-between p-4 bg-white rounded-xl border shadow-sm hover:shadow-md transition"
        >
          {/* Left Side */}
          <div className="flex gap-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-24 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-gray-800">
                {product.name}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Size: {product.size} | Color: {product.color}
              </p>

              <div className="flex items-center mt-3">
                <button className="w-8 h-8 border rounded-lg hover:bg-gray-100">
                  -
                </button>

                <span className="mx-4 font-medium">
                  {product.quantity}
                </span>

                <button className="w-8 h-8 border rounded-lg hover:bg-gray-100">
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex flex-col items-end">
            <p className="font-semibold text-lg text-gray-800">
              ₹{product.price}
            </p>

            <button className="mt-3 text-red-500 hover:text-red-700 transition">
              <RiDeleteBin3Line className="h-5 w-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartContents;