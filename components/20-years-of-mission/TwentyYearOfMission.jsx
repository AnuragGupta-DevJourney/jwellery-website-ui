import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MdArrowOutward } from "react-icons/md";

function TwentyYearOfMission() {
  // 20 years of our mission resources
  const missionDetails = [
    { images: "sig-col.webp", label: "Collections" },
    {
      images: "jane-goodall.webp",
      label: "The Jane Goodall Collection",
    },
    {
      images: "flawless-connection.webp",
      label: "The Flawless Collection",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto px-6 max-sm:px-0 "
        data-aos="fade-up"
        data-aos-duaration="3000"
      >
        <div className="overflow-hidden">
          <Image
            width={600}
            height={600}
            src="/assets/images/modelwithjewelry.webp"
            alt="Model with Jewelry"
            className="w-full transition-all duration-300 hover:scale-125 h-auto rounded-lg object-cover p-1 bg-green-900/20 shadow-lg"
          />
        </div>
        <div>
          <h4
            className="uppercase tracking-widest text-gray-500 text-sm text-center mb-2"
            data-aos="fade-up"
          >
            20 Years of Our Mission
          </h4>
          <h2
            className="text-2xl font-light text-gray-700 font-serif text-center px-4 leading-relaxed tracking-normal mb-4"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            From our pioneering diamond standards to our unmatched transparency,
            we're redefining what it means to design, craft, and experience
            jewelry that makes a real difference.
          </h2>
          <div
            className="text-center mb-5"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <Link
              href="#"
              className="w-fit mx-auto text-black px-8 py-2 bg-transparent border border-black  my-3 flex items-center justify-center rounded cursor-pointer relative overflow-hidden transition-all duration-500 ease-in-out shadow-md hover:scale-105 hover:shadow-lg before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-[#0c0c0c] before:to-[rgb(18,66,28)] before:transition-all before:duration-300 before:ease-in-out before:z-[-1] before:rounded hover:before:left-0 font-medium hover:text-white"
            >
              Learn More...{" "}
              <i className="text-xl">
                <MdArrowOutward />
              </i>
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {missionDetails.map((item, idx) => (
              <div key={idx} data-aos="fade-down" data-aos-delay={idx * 200}>
                <div className="text-center transition-all duration-300 hover:scale-105 hover:-translate-y-2">
                  <Image
                    width={300}
                    height={300}
                    src={`/assets/images/${item.images}`}
                    alt={item.label}
                    className="w-full h-auto rounded-md shadow-lg"
                  />
                  <p className="mt-2 text-sm font-medium text-gray-800">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TwentyYearOfMission;
