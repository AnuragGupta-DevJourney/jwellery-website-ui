"use client";

import Image from "next/image";
import React from "react";

function PopularEngagementRing() {
  const popularEngagementRingDetails = [
    {
      title: "Solitaire Rings",
      imageUrl: "/assets/images/solitaire-rings.jpg",
    },
    {
      title: "Nature Inspired Rings",
      imageUrl: "/assets/images/nature-inspired-rings.jpg",
    },
    {
      title: "Three Stone Rings",
      imageUrl: "/assets/images/three-stone-rings.jpg",
    },
    { title: "Bridal Sets", imageUrl: "/assets/images/bridal-sets.jpg" },
  ];

  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h1
          className="text-3xl md:text-4xl font-[Georgia] text-left text-gray-900 mb-4"
          data-aos="fade-right"
        >
          Popular Engagement Rings
        </h1>
        <p
          className="text-gray-700 text-lg text-left mb-10"
          data-aos="fade-right"
          data-aos-delay="200"
        >
          Artistry and craftsmanship in every detail.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {popularEngagementRingDetails.map((detail, idx) => (
            <div key={idx} className=" transition-transform duration-300 " data-aos="fade-up"  data-aos-delay={idx * 300}>
              <div className="overflow-hidden shadow-sm p-0.5 bg-[#4c8380] rounded">
                <Image
                  width={300}
                  height={300}
                  src={detail.imageUrl}
                  alt={detail.title}
                  className="w-full h-[400px] transition-all duration-300 object-cover rounded hover:scale-125 "
                />
              </div>
              <p className="mt-2 text-left text-base font-medium text-gray-900">
                {detail.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularEngagementRing;
