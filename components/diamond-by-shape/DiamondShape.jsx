import Image from "next/image";
import React, { useState } from "react";

function DiamondShape() {
  const [ringImage, setRingImage] = useState("/assets/images/oval-ring.webp");
  const ringShapes = [
    { name: "Oval", hover: "oval-ring.webp", default: "oval.webp" },
    { name: "Round", hover: "round-ring.jpg", default: "round-shape.jpg" },
    {
      name: "Emerald",
      hover: "emarald-ring.jpg",
      default: "emarald-shape.jpg",
    },
    {
      name: "Marquise",
      hover: "marquise-ring.jpg",
      default: "marquise-shape.jpg",
    },
    { name: "Radiant", hover: "radiant-ring.jpg", default: "radiant.jpg" },
    { name: "Pear", hover: "pear-ring.jpg", default: "pear-shape.jpg" },
    {
      name: "Elongated Cushion",
      hover: "elongated-cushion-ring.jpg",
      default: "elongated-cushion-shape.jpg",
    },
    {
      name: "Cushion",
      hover: "cushion-ring.jpg",
      default: "cushion-cut-shape.jpg",
    },
    {
      name: "Princess",
      hover: "princess-cut-ring.jpg",
      default: "princess-cut-shape.jpg",
    },
    {
      name: "Asscher",
      hover: "asscher-ring.jpg",
      default: "asscher-shape.jpg",
    },
  ];
  return (
    <section className="bg-white py-20 px-6 max-sm:px-2">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-center text-center">
          <h2
            className="text-4xl font-serif text-gray-900 mb-6"
            data-aos="fade-right"
          >
            Shop Diamonds by Shape
          </h2>
          <Image
            width={300}
            height={300}
            id="ringImage"
            src={ringImage}
            alt="Ring"
            className="w-64 h-64 object-contain md:w-72 drop-shadow-md transition-all duration-300"
            data-aos="zoom-in-right"
            data-aos-delay="200"
          />
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-6 sm:gap-8 justify-items-center">
          {ringShapes.map((shape, idx) => (
            <div
              key={idx}
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
              className="text-center cursor-pointer group"
              onMouseOver={() => setRingImage(`/assets/images/${shape.hover}`)}
              // onMouseOut={() => setRingImage("/assets/images/oval-ring.webp")}
            >
              <Image
                width={300}
                height={300}
                src={`/assets/images/${shape.default}`}
                alt={shape.name}
                className="
                mx-auto mt-4 w-16 h-16 object-contain group-hover:scale-105 transition "
              />
              <p className="mt-2 text-sm font-medium text-gray-700 group-hover:text-black">
                {shape.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DiamondShape;
