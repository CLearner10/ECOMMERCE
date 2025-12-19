import React from "react";
import { useNavigate } from "react-router-dom";

// Import images from assets
import Rob1 from "./assets/images/rob-1.png";
import Rob2 from "./assets/images/rob-2.png";
import Rob3 from "./assets/images/rob-3.png";
import Rob4 from "./assets/images/rob-4.png";

const products = [
  {
    id: 1,
    name: "MARIA",
    image: Rob1,
    price: 4999,
  },
  {
    id: 2,
    name: "SOPHIA",
    image: Rob2,
    price: 7999,
  },
  {
    id: 3,
    name: "GEN-ALPHA",
    image: Rob3,
    price: 2999,
  },
  {
    id: 4,
    name: "Maya",
    image: Rob4,
    price: 5999,
  },
];

export default function Products() {
  const navigate = useNavigate();

  const handleProductClick = (product) => {
    navigate("/cart", { state: { product } });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-10">
        InEra Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => handleProductClick(product)}
            className="cursor-pointer bg-white rounded-2xl shadow hover:shadow-lg transition p-4 text-center"
          >
            <img
              src={product.image}
              alt={product.name}
              className="rounded-xl mb-4"
            />
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="text-gray-600">₹{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
