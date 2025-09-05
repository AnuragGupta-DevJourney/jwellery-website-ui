import Image from "next/image";
import React, { useState } from "react";

function JewelryCategory() {
  // used for jwellery category overllay image index
  const [activeIndex, setActiveIndex] = useState(null);
  // handling overllay image index and its created specially for mobile
  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const jewelryCategories = [
    {
      defaultimages: "/assets/images/eng-rings.jpg",
      hoverimages: "/assets/images/eng-rin.jpg",
      label: "Engagement Rings",
    },
    {
      defaultimages: "/assets/images/wom-wed-rings.jpg",
      hoverimages: "/assets/images/wo-wed-rings.jpg",
      label: "Women's Wedding Rings",
    },
    {
      defaultimages: "/assets/images/men-ring.jpg",
      hoverimages: "/assets/images/man-wed-rings.jpg",
      label: "Men's Wedding Rings",
    },
    {
      defaultimages: "/assets/images/gem-ring.jpg",
      hoverimages: "/assets/images/gemstone-rings.jpg",
      label: "Gemstone Rings",
    },
    {
      defaultimages: "/assets/images/fin-jewel.jpg",
      hoverimages: "/assets/images/fine-jewelry.jpg",
      label: "Fine Jewelry",
    },
    {
      defaultimages: "/assets/images/best-selling.jpg",
      hoverimages: "/assets/images/best-sellers.jpg",
      label: "Best Sellers",
    },
  ];

  return (
    <section className="bg-[var(--light-primary)] py-12">
      <h1 data-aos="fade-right" className="text-3xl font-bold mb-6">
        Shop Jewelry By Category
      </h1>
      <p
        data-aos="fade-right"
        data-aos-delay="100"
        className="text-gray-700 text-lg mb-6"
      >
        Thoughtfully designed collections for the big day and every day.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {jewelryCategories.map((category, idx) => {
          const { defaultimages, hoverimages, label } = category;

          const isActive = activeIndex === idx;

          return (
            <div
              key={idx}
              className="group cursor-pointer text-center"
              onClick={() => handleToggle(idx)} // Tap on mobile
              data-aos="flip-up"
              data-aos-delay={idx * 200}
            >
              <div className="relative w-full h-72 overflow-hidden rounded shadow">
                <Image
                  width={300}
                  height={300}
                  src={isActive ? hoverimages : defaultimages}
                  alt={label}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                />
                <Image
                  width={300}
                  height={300}
                  src={hoverimages}
                  alt={`${label} Hover`}
                  className={`absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-300 ${
                    isActive
                      ? "opacity-100 "
                      : "group-hover:opacity-100 hover:scale-110"
                  }`}
                />
              </div>
              <h3 className="mt-3 text-sm md:text-base">{label}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default JewelryCategory;
