import Image from "next/image";
import Link from "next/link";
import React from "react";

function EngagementRingsHeroSection() {
  // steps for ring making process
  const steps = [
    {
      title: "Design Your Ring",
      subtitle: "1 Choose Setting",
      link: null,
    },
    {
      title: "Choose Diamond",
      subtitle: "Browse Diamonds",
      link: "#",
    },
    {
      title: "Complete Ring",
      subtitle: "Select Ring Size",
      link: null,
    },
  ];

  //   categories of rings
  const categories = [
    { label: "Solitaire", image: "/assets/images/solitaire.jpg" },
    { label: "Accents", image: "/assets/images/accents.jpg" },
    { label: "Three Stone", image: "/assets/images/three-stone.jpg" },
    { label: "Hidden Halo", image: "/assets/images/hidden-halo.jpg" },
    { label: "Nature Inspired", image: "/assets/images/NatureInspired.jpg" },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-7xl my-2 mx-auto px-4 py-4 text-sm text-gray-600">
        <Link href="/" className="hover:text-gray-800">
          Home
        </Link>{" "}
        /<span className="text-gray-500 ml-1">Engagement Rings</span>
      </div>

      {/* Title & Subtitle */}
      <section className="text-center max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-serif mb-3">Engagement Rings</h1>
        <p className="text-gray-600 text-lg">
          From solitaires to diamond accents, choose your dream engagement ring
          and we'll bring it to life.
        </p>
      </section>

      {/* Step Progress Bar */}
      <section className="max-w-6xl mx-auto mt-8 px-4">
        <div className="flex justify-between items-center border rounded-lg bg-white shadow-sm overflow-hidden">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`w-1/3 p-4 text-center ${
                index !== steps.length - 1 ? "border-r" : ""
              }`}
            >
              <p className="font-medium text-gray-800">{step.title}</p>
              {step.link ? (
                <Link
                  href={step.link}
                  className="text-sm text-blue-600 hover:underline"
                >
                  {step.subtitle}
                </Link>
              ) : (
                <p className="text-sm text-gray-500">{step.subtitle}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ring category section start here */}
      <section className="max-w-7xl mx-auto mt-8 px-4 relative">
        <div className="flex overflow-x-auto space-x-6 p-4 no-scrollbar">
          {categories.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-48 text-center transition-transform hover:scale-105"
            >
              <Image
                width={300}
                height={300}
                src={item.image}
                alt={item.label}
                className="w-56 h-48 mx-auto mb-2 rounded hover:border border-black object-cover"
              />
              <p className="text-sm text-gray-700">{item.label}</p>
            </div>
          ))}
        </div>
      </section>
      {/* ring category section end here */}
    </>
  );
}

export default EngagementRingsHeroSection;
