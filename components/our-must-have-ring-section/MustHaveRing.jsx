import Image from "next/image";
import Link from "next/link";
import React from "react";

function MustHaveRing() {
  // additonal feature ring of popular engagement Rings
  const additonalRingDetails = [
    { images: "eternity-rings.webp", label: "Eternity Rings" },
    { images: "bezel-rings.webp", label: "Bezel Rings" },
    { images: "curved-rings.webp", label: "Curved Rings" },
    { images: "lab-diamond-rings.webp", label: "Lab Diamond Rings" },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10 px-4 md:px-8">
      <div
        className="relative group min-h-[400px]"
        data-aos="fade-up"
        data-aos-duration="2000"
      >
        <Image
          width={300}
          height={300}
          src="/assets/images/stacked-rings.webp"
          alt="Start Your Stack"
          className="w-full h-full object-cover rounded-lg"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition duration-300 rounded-lg space-y-2.5" />
        <div className="absolute bottom-10 left-4 sm:left-10 text-left text-white space-y-3">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Start Your Stack
          </h2>
          <Link
            href="#"
            className="w-fit px-6 py-1.5 bg-transparent border border-white hover:bg-[var(--cta)] my-3 flex items-center justify-center rounded-xl cursor-pointer relative overflow-hidden transition-all duration-500 ease-in-out shadow-md hover:scale-105 hover:shadow-lg before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-[#009b49] before:to-[rgb(105,184,141)] before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-xl hover:before:left-0 text-[#fff] font-medium"
          >
            Shop Now
          </Link>
        </div>
      </div>
      <div>
        <h3
          className="sm:text-2xl font-semibold mb-4 text-gray-900"
          data-axos="fade-up"
        >
          Our Must-Have Rings
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {additonalRingDetails.map((item, idx) => (
            <div
              key={idx}
              className="group text-center cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={idx * 200}
            >
              <div className="relative w-full h-40 sm:h-48 overflow-hidden rounded shadow-lg hover:-skew-1 transition-all duration-300">
                <Image
                  width={300}
                  height={300}
                  src={`/assets/images/${item.images}`}
                  alt={item.label}
                  className="absolute inset-0 w-full h-full object-cover transition duration-300 group-hover:scale-110"
                />
              </div>
              <h4 className="mt-2 text-sm md:text-base text-left font-medium text-gray-800">
                {item.label}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MustHaveRing;
