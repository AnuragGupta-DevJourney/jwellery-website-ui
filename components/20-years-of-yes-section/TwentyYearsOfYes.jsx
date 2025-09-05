import Image from "next/image";
import Link from "next/link";
import React from "react";

function TwentyYearsOfYes() {
  const resourcesDetails = [
    {
      images: "signature-collections.webp",
      title: "Signature Collections",
      subtitle: "The smallest details make the biggest impact.",
    },
    {
      images: "pacific-green-lab-diamonds.webp",
      title: "Pacific Green Lab Diamonds",
      subtitle: "A new and exclusive color.",
    },
    {
      images: "20th-ann-collection.webp",
      title: "20th Anniversary Collection",
      subtitle: "Celebrating two decades of brilliance.",
    },
  ];

  return (
    <section className="bg-white py-16 w-full">
      <h2 className="text-3xl font-bold text-left mb-12" data-aos="fade-right">
        20 Years of Yes
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 w-full">
        {resourcesDetails.map((item, idx) => (
          <div
            key={idx}
            className="group relative bg-black overflow-hidden rounded-lg shadow-lg"
            data-aos="fade-up"
            data-aos-delay={(idx + 1) * 400}
            data-aos-duration="800"
          >
            <Image
              width={300}
              height={300}
              src={`/assets/images/${item.images}`}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent p-6 flex flex-col justify-end">
              <h3 className="text-white text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-200 text-sm mb-4">{item.subtitle}</p>
              <Link
                href="#"
                className=" px-6 py-1.5 bg-transparent border border-white hover:bg-[var(--cta)] my-3 flex items-center justify-center rounded-md cursor-pointer relative overflow-hidden transition-all duration-500 ease-in-out shadow-md hover:scale-105 hover:shadow-lg before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-[#009b49] before:to-[rgb(105,184,141)] before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-md hover:before:left-0 text-[#fff] font-medium"
              >
                Shop Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TwentyYearsOfYes;
