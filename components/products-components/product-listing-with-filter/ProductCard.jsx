import Image from "next/image";
import React, { useState } from "react";

function ProductCard({ product }) {
  const [currentImage, setCurrentImage] = useState(product.images[0].src);
  return (
    <div className="group bg-white rounded-lg shadow-sm hover:shadow-lg border border-slate-300 p-4 relative transition">
      <div className="overflow-hidden rounded relative">
        <Image
          width={300}
          height={300}
          src={currentImage}
          alt={product.title}
          className="w-full h-[280px] transform group-hover:scale-105 transition-all duration-200 ring-image fade-img "
        />
        {product.badge && (
          <span className="absolute top-5 left-5 bg-white text-xs uppercase px-2 py-1 rounded-lg">
            {product.badge}
          </span>
        )}
        <button className="absolute top-5 right-5 text-gray-400 hover:text-red-500 cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41 1.01 4.5 2.09C12.09 5.01 13.76 4 15.5 4 18 4 20 6 20 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-3">
        {product.images.map((variant, idx) => (
          <span
            key={idx}
            className={`w-5 h-5 rounded-full border cursor-pointer ${
              variant.color
            } ${variant.src === currentImage ? "ring-2 ring-black" : ""}`}
            onClick={() => setCurrentImage(variant.src)}
          ></span>
        ))}
      </div>

      <p className="mt-3 text-center text-sm text-gray-700 group-hover:underline">
        {product.title}
      </p>
      <p className="mt-1 text-center text-lg font-semibold text-gray-900">
        {product.price}
      </p>
    </div>
  );
}

export default ProductCard;
