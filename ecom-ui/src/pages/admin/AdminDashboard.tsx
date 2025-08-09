import React, { useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import ProductManager from "./ProductManager";

export default function AdminDashboard() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("products");

  React.useEffect(() => {
    if (location.pathname.includes("products")) {
      setActiveTab("products");
    } else if (location.pathname.includes("orders")) {
      setActiveTab("orders");
    } else {
      setActiveTab("");
    }
  }, [location.pathname]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Page Header */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <span className="text-sm text-gray-500">
          Manage products and settings
        </span>
      </div>

      {/* Navigation */}
      <div className="bg-white shadow-md rounded-lg p-4 mb-6">
        <nav className="flex gap-4">
          <Link
            to="/admin/products"
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 rounded-lg shadow transition-all duration-200 ${
              activeTab === "products"
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Products
          </Link>

          <Link
            to="/admin/orders"
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 rounded-lg shadow transition-all duration-200 ${
              activeTab === "orders"
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Orders
          </Link>
        </nav>
      </div>

      {/* Content */}
      <div className="bg-white shadow-md rounded-lg p-6 min-h-[300px]">
        <Routes>
          <Route path="products" element={<ProductManager />} />
          <Route
            path=""
            element={
              <div className="text-gray-500 italic">
                Select an admin tool from the menu above
              </div>
            }
          />
        </Routes>
      </div>
    </div>
  );
}
