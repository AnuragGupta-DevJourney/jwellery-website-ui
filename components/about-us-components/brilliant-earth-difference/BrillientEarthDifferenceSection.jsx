import Image from "next/image";
import React from "react";

function BrillientEarthDifferenceSection() {
  const differenceSections = [
    {
      title: "EXPERTLY DESIGNED JEWELRY",
      image: "uploads/ring.avif",
      alt: "Expertly Designed Jewelry",
      text: `Award-winning designers in our San Francisco studio dream up each piece, considering every aspect of the distinct design. Then, artisans with masterful attention to detail bring our jewelry to life, so you can wear it forever.`,
      reverse: true,
    },
    {
      title: "ETHICALLY CRAFTED JEWELRY",
      image: "uploads/ring2.avif",
      alt: "Ethically Crafted Jewelry",
      text: `Every aspect of our jewelry is ethically crafted, from the minute the materials are sourced, to the moment you put it on — because we believe you should feel good about what you're wearing.`,
      reverse: false,
    },
    {
      title: "UNIQUELY YOURS",
      image: "uploads/ring3.avif",
      alt: "Uniquely Yours Jewelry",
      text: `We craft our jewelry joyfully, and just for you. Whether it's a made-to-order, one-of-a-kind engagement ring or a personalized piece of fine jewelry, our designs reflect the unique story of who you are.`,
      reverse: true,
    },
  ];

  return (
    <div className="bg-[var(--light)] py-16 px-6">
      {/* BRILLIANT EARTH DIFFERENCE START HERE */}
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="uppercase text-[32px] md:text-[40px] font-semibold tracking-wider mb-6">
            THE BRILLIANT EARTH DIFFERENCE
          </h1>
        </div>

        <div className="w-full flex flex-col items-start justify-start">
          {differenceSections.map(
            ({ title, image, alt, text, reverse }, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  reverse ? "md:flex-row-reverse" : "md:flex-row"
                } items-start gap-12 mb-20 w-full`}
              >
                <div className="md:w-1/2 flex justify-start">
                  <img
                    src={image}
                    alt={alt}
                    className="w-full max-w-[500px] shadow-md"
                  />
                </div>
                <div className="md:w-1/2 text-left">
                  <h2
                    className="font-light uppercase text-[28px] md:text-[40px] tracking-wider mb-4"
                    style={{ fontFamily: "Avenir Book" }}
                  >
                    {title.split(" ").map((word, i) => (
                      <React.Fragment key={i}>
                        {word}
                        {i === title.split(" ").length - 2 ? <br /> : " "}
                      </React.Fragment>
                    ))}
                  </h2>
                  <div className="w-24 h-px bg-[#8B4513] mb-6" />
                  <p className="text-gray-700 leading-relaxed text-[16px]">
                    {text}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </div>
      {/* BRILLIANT EARTH DIFFERENCE END HERE */}

      {/* BRILLIANT EARTH EXPRRIENCE START HERE */}
      <div className="section4 px-6">
        <h1 className="text-center uppercase text-3xl font-semibold mt-20">
          The Brilliant Earth Experience
        </h1>

        <div className="first_info flex flex-col md:flex-row items-center justify-center gap-8 mt-12">
          {/* Text Content */}
          <div className="text-content max-w-lg">
            <h1
              className="font-light uppercase text-black leading-tight mb-6"
              style={{ fontFamily: "Avenir Book", fontSize: "42px" }}
            >
              We're Here for You
            </h1>
            <div className="w-[200px] h-[2px] bg-[#004d46] my-4" />
            <p className="text-gray-600 leading-snug">
              Appointments are relaxed, joyful, and tailored to you. Whether
              it's a milestone moment or an everyday luxury, we're here to help
              you start your stack, find your fit, and design the perfect piece.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="bg-transparent border border-black text-black px-4 py-2 hover:bg-black hover:text-white transition duration-300 cursor-pointer">
                Visit a showroom
              </button>
              <button className="bg-black text-white border border-black  px-4 py-2 hover:bg-white hover:text-black transition duration-300 cursor-pointer">
                Book a virtual appointment
              </button>
            </div>
          </div>

          {/* Image */}
          <Image
            width={500}
            height={500}
            src="/uploads/img1.webp"
            alt="Jewelry Ring"
            className="w-full md:w-[600px] max-w-full object-cover"
          />
        </div>
      </div>
      {/* BRILLIANT EARTH EXPRRIENCE END HERE */}
    </div>
  );
}

export default BrillientEarthDifferenceSection;
