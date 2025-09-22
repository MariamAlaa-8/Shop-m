'use client'

import Loading from "@/app/loading";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AllOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
   const section=useSession();
      let router=useRouter()

  async function getOrder() {
        if (section.status !== 'authenticated') {
        setLoading(false);
        setOrders([]); 
        return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/orders/user/" +
          localStorage.getItem("userId")
      );
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      //console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  }
  

  useEffect(() => {
    getOrder();
  }, [section.status]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
        
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center border border-gray-200">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-xl font-medium text-gray-800 mb-2">No orders found</h3>
            <p className="text-gray-600">You haven't placed any orders yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white   border border-gray-200   cursor-pointer rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl"
              >
                {/* Order Header */}
                <div className="bg-black text-white flex flex-col md:flex-row justify-between items-start md:items-center px-6 py-4">
                  <div>
                    <h2 className="text-lg font-semibold">Order #{order.id}</h2>
                    <p className="text-sm opacity-80 mt-1">
                      {new Date(order.createdAt).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      order.isDelivered ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.isDelivered ? 'Delivered' : 'Processing'}
                    </span>
                  </div>
                </div>

                {/* Order Info */}
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center">
                    <div className="bg-gray-100 p-2 rounded-lg mr-3">
                      <span className="text-gray-700">💰</span>
                    </div>
                    <div>
                      <p className="text-gray-600">Total Price</p>
                      <p className="font-semibold text-gray-900">{order.totalOrderPrice} EGP</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-gray-100 p-2 rounded-lg mr-3">
                      <span className="text-gray-700">💳</span>
                    </div>
                    <div>
                      <p className="text-gray-600">Payment Method</p>
                      <p className="font-semibold text-gray-900">{order.paymentMethodType}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-gray-100 p-2 rounded-lg mr-3">
                      <span className="text-gray-700">✔</span>
                    </div>
                    <div>
                      <p className="text-gray-600">Payment Status</p>
                      <p className={`font-semibold ${
                        order.isPaid ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {order.isPaid ? 'Paid' : 'Not Paid'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-gray-100 p-2 rounded-lg mr-3">
                      <span className="text-gray-700">🚚</span>
                    </div>
                    <div>
                      <p className="text-gray-600">Delivery Status</p>
                      <p className={`font-semibold ${
                        order.isDelivered ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        {order.isDelivered ? 'Delivered' : 'In Progress'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="px-6 pb-4 border-t border-gray-100 pt-4">
                  <h3 className="font-bold text-gray-800 mb-2 flex items-center">
                    <span className="bg-gray-100 p-1 rounded mr-2">🏠</span>
                    Shipping Address
                  </h3>
                  <p className="text-gray-700 text-sm pl-7">
                    {order.shippingAddress?.details}, {order.shippingAddress?.city}
                    <br />
                    Phone: {order.shippingAddress?.phone}
                  </p>
                </div>

                {/* Products */}
                <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                    <span className="bg-gray-100 p-1 rounded mr-2">🛒</span>
                    Products
                  </h3>
                  <div className="space-y-3">
                    {order.cartItems?.map((item: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-gray-100"
                      >
                        <img
                          src={item.product?.imageCover}
                          alt={item.product?.title}
                          className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800 text-sm">
                            {item.product?.title}
                          </p>
                          <p className="text-gray-600 text-xs">
                            Quantity: {item.count} × {item.price} EGP
                          </p>
                        </div>
                        <p className="font-bold text-gray-900">
                          {item.count * item.price} EGP
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}