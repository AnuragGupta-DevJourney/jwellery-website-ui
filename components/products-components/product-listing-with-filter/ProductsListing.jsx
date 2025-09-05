import React, { useState } from "react";
import ProductCard from "./ProductCard";

function ProductsListing() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const ringProducts = [
    {
      title: "Secret Garden Diamond Ring (1/2 ct. tw.)",
      price: "$2,890",
      badge: "Award Winning",
      images: [
        { color: "bg-gray-200", src: "/assets/images/white gold-sec-gar.webp" },
        { color: "bg-yellow-300", src: "/assets/images/secret-garden.webp" },
        { color: "bg-pink-200", src: "/assets/images/rose gold-sec-gar.webp" },
        { color: "bg-gray-300", src: "/assets/images/Platinium-sec-gar.webp" },
      ],
    },
    {
      title: "Secret Garden Diamond Ring (1/2 ct. tw.)",
      price: "$2,890",
      badge: "Hidden Halo",
      images: [
        { color: "bg-yellow-400", src: "/assets/images/secret-garden.webp" },
        { color: "bg-gray-300", src: "/assets/images/nadia.webp" },
        { color: "bg-pink-200", src: "/assets/images/demi.webp" },
        { color: "bg-gray-500", src: "/assets/images/hidden-halo.jpg" },
      ],
    },
    {
      title: "Secret Garden Diamond Ring (1/2 ct. tw.)",
      price: "$2,890",
      badge: null,
      images: [
        { color: "bg-yellow-400", src: "/assets/images/secret-garden.webp" },
        { color: "bg-gray-300", src: "/assets/images/nadia.webp" },
        { color: "bg-pink-200", src: "/assets/images/demi.webp" },
        { color: "bg-gray-500", src: "/assets/images/hidden-halo.jpg" },
      ],
    },
    {
      title: "Secret Garden Diamond Ring (1/2 ct. tw.)",
      price: "$2,890",
      badge: "Award Winning",
      images: [
        { color: "bg-yellow-400", src: "/assets/images/secret-garden.webp" },
        { color: "bg-gray-300", src: "/assets/images/nadia.webp" },
        { color: "bg-pink-200   ", src: "/assets/images/demi.webp" },
        { color: "bg-gray-500", src: "/assets/images/hidden-halo.jpg" },
      ],
    },
  ];

  return (
    <>
      {/* Filters + Sorting Top Bar */}
      <section className="max-w-7xl mx-auto px-4 mt-8 flex justify-between items-center">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="flex items-center gap-2 border px-4 py-2 rounded shadow-sm hover:bg-gray-50"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 4a1 1 0 012 0v16a1 1 0 01-2 0V4zm6 4a1 1 0 012 0v12a1 1 0 01-2 0V8zm6 4a1 1 0 012 0v8a1 1 0 01-2 0v-8zm6 4a1 1 0 012 0v4a1 1 0 01-2 0v-4z"
            />
          </svg>
          Filters
        </button>

        <div>
          <label htmlFor="sort" className="text-sm text-gray-600 mr-2">
            Sort By:
          </label>
          <select id="sort" className="border px-3 py-2 rounded">
            <option>Best Sellers</option>
            <option>New Arrivals</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {ringProducts.map((ring, index) => (
          <ProductCard product={ring} key={index} />
        ))}
      </section>

      {/* Filter Sidebar */}
      <div
        className={`fixed top-0 left-0 w-80 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 overflow-y-auto ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-4 py-4 border-b">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="text-gray-500 hover:text-black text-2xl"
          >
            &times;
          </button>
        </div>

        <div className="p-4 space-y-6">
          {/* Setting Style */}
          <div>
            <h3 className="font-medium text-gray-800 mb-2">Setting Style</h3>
            <select className="w-full border px-3 py-2 rounded">
              <option>All</option>
              <option>Solitaire</option>
              <option>Halo</option>
              <option>Three Stone</option>
            </select>
          </div>

          {/* Metal */}
          <div>
            <h3 className="font-medium text-gray-800 mb-2">Metal</h3>
            <select className="w-full border px-3 py-2 rounded">
              <option>All</option>
              <option>Platinum</option>
              <option>White Gold</option>
              <option>Yellow Gold</option>
              <option>Rose Gold</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <h3 className="font-medium text-gray-800 mb-2">Price Range</h3>
            <input
              type="range"
              min="500"
              max="7500"
              step="50"
              defaultValue="2000"
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-600">
              <span>$500</span>
              <span>$7500</span>
            </div>
          </div>

          <button className="w-full bg-teal-700 text-white py-3 rounded hover:bg-teal-800">
            View Results
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductsListing;
