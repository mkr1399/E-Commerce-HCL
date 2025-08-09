import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Product } from "../types";
import { ProductAPI, CartAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const { user } = useAuth();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (id) ProductAPI.get(id).then(setProduct);
  }, [id]);

  const add = async () => {
    if (!user) return alert("Please login first!");
    if (product) await CartAPI.addItem(user.id, { product, quantity: qty });
    alert("Item added to cart!");
  };

  if (!product)
    return (
      <div className="flex justify-center items-center h-[60vh] text-lg font-medium text-gray-600">
        Loading...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden mt-10 p-6 md:p-10">
      {/* Product Image & Info */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="flex justify-center items-center">
          <img
            src={product.image || "/placeholder.jpg"}
            alt={product.name}
            className="rounded-lg shadow-md w-full max-w-md object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        <div className="flex flex-col justify-between">
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          {/* Description */}
          <p className="mt-4 text-gray-700 leading-relaxed">
            {product.description}
          </p>

          {/* Price */}
          <div className="mt-6 text-2xl font-semibold text-blue-600">
            ${product.price.toFixed(2)}
          </div>

          {/* Quantity & Button */}
          <div className="mt-6 flex items-center gap-3">
            <input
              type="number"
              value={qty}
              min={1}
              onChange={(e) => setQty(Number(e.target.value))}
              className="border border-gray-300 p-2 rounded-lg w-20 text-center focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={add}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-all duration-200 active:scale-95"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
