import React, { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Cart() {
  const location = useLocation();
  const productFromPage = location.state?.product;

  const [cart, setCart] = useState(
    productFromPage ? [productFromPage] : []
  );

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-8">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-600">
          Your cart is empty
        </p>
      ) : (
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-6 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b pb-4"
            >
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-600">₹{item.price}</p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="px-4 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))}

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹{totalAmount}</span>
          </div>

          {/* PAYMENT LINK */}
          {/* <a
            href="https://rzp.io/l/test-payment"  // sample Razorpay link
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center mt-4 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition"
          >
            Proceed to Payment
          </a> */}
        </div>
      )}
    </div>
  );
}
