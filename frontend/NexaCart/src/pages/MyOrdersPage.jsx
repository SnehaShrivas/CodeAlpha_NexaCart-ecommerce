import React, { useEffect, useState } from "react";

// ===== Import Images from Assets =====
import profile1 from "../assets/profile1.png";
import profile2 from "../assets/profile2.png";
import { useNavigate } from "react-router-dom";

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      const mockOrders = [
        {
          _id: "12345",
          createdAt: new Date(),
          shippingAddress: {
            city: "New York",
            country: "USA",
          },
          orderItems: [
            {
              name: "Premium Jacket",
              image: profile1,
            },
          ],
          totalPrice: 120,
          isPaid: true,
        },
        {
          _id: "34567",
          createdAt: new Date(),
          shippingAddress: {
            city: "California",
            country: "USA",
          },
          orderItems: [
            {
              name: "Denim Jacket",
              image: profile2,
            },
          ],
          totalPrice: 180,
          isPaid: false,
        },
      ];

      setOrders(mockOrders);
    }, 800);
  }, []);

  const handleRowClick = (orderId) => {
    navigate(`/order/${orderId}`);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden">
      {/* Header */}
      <div className="bg-blue-950 px-6 py-5">
        <h2 className="text-2xl md:text-3xl font-bold text-white">
          My Orders
        </h2>

        <p className="text-blue-100 mt-2 text-sm">
          View and track all your recent orders.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-blue-50 border-b border-blue-100">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-blue-950">
                Product
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-blue-950">
                Order ID
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-blue-950">
                Date
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-blue-950">
                Address
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-blue-950">
                Items
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-blue-950">
                Price
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-blue-950">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr
                  key={order._id}
                  onClick={() => handleRowClick(order._id)}
                  className="border-b border-gray-100 hover:bg-blue-50 transition-all duration-300"
                >
                  {/* Product */}
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <img
                        src={order.orderItems[0].image}
                        alt={order.orderItems[0].name}
                        className="w-16 h-16 rounded-2xl object-cover border border-blue-100 shadow-sm"
                      />

                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {order.orderItems[0].name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          Premium Collection
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Order ID */}
                  <td className="px-6 py-5 font-semibold text-blue-950">
                    #{order._id}
                  </td>

                  {/* Date */}
                  <td className="px-6 py-5 text-gray-600">
                    <div>
                      <p>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>

                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </td>

                  {/* Address */}
                  <td className="px-6 py-5 text-gray-600">
                    {order.shippingAddress
                      ? `${order.shippingAddress.city}, ${order.shippingAddress.country}`
                      : "N/A"}
                  </td>

                  {/* Items */}
                  <td className="px-6 py-5 text-gray-700 font-medium">
                    {order.orderItems.length}{" "}
                    {order.orderItems.length > 1 ? "Items" : "Item"}
                  </td>

                  {/* Price */}
                  <td className="px-6 py-5 font-bold text-gray-900">
                    ${order.totalPrice}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-5">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        order.isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.isPaid ? "Paid" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="py-16 text-center">
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-10 h-10 text-blue-950"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 4h12m-9 0a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2z"
                        />
                      </svg>
                    </div>

                    <h3 className="text-xl font-bold text-blue-950">
                      No Orders Found
                    </h3>

                    <p className="text-gray-500 mt-2">
                      You haven't placed any orders yet.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyOrdersPage;