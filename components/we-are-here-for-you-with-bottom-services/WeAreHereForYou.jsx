import Image from "next/image";
import Link from "next/link";
import React from "react";

import { FaHeadset, FaRing, FaShieldAlt, FaShippingFast } from "react-icons/fa";
import { IoDiamond } from "react-icons/io5";

function WeAreHereForYou() {
  //We've Got You Covered

  const ourServices = [
    { title: "FREE SHIPPING & RETURNS", icon: <FaShippingFast /> },
    { title: "FREE LIFETIME WARRANTY", icon: <FaShieldAlt /> },
    { title: "24/7 CUSTOMER SUPPORT", icon: <FaHeadset /> },
    { title: "LIFETIME DIAMOND UPGRADE", icon: <IoDiamond /> },
    { title: "FREE 60-DAY RESIZING", icon: <FaRing /> },
  ];

  return (
    <>
      {/* We're Here for You, In Person and Online */}
      <section className="bg-white py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              width={600}
              height={600}
              src="/assets/images/office.jpg"
              alt="Model with Jewelry"
              className="w-full h-auto rounded-lg object-cover"
              data-aos="fade-up"
              data-aos-duration="3000"
            />
          </div>
          <div className="p-6 max-sm:p-0">
            <h2
              className="text-3xl font-medium mb-4 font-serif"
              data-aos="fade-up"
            >
              We're Here for You, In Person and Online
            </h2>
            <p
              className="text-gray-700 mb-6"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Whether it’s at a store near you or online, we curate your
              appointment just for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#"
                className=" text-black px-8 py-2 bg-transparent border border-black  my-3 flex items-center justify-center rounded cursor-pointer relative overflow-hidden transition-all duration-500 ease-in-out shadow-md hover:scale-105 hover:shadow-lg before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-[#0c0c0c] before:to-[rgb(18,66,28)] before:transition-all before:duration-300 before:ease-in-out before:z-[-1] before:rounded hover:before:left-0 font-medium hover:text-white"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                Visit a Showroom
              </Link>
              <Link
                href="#"
                className=" text-black px-8 py-2 bg-transparent border border-black  my-3 flex items-center justify-center rounded cursor-pointer relative overflow-hidden transition-all duration-500 ease-in-out shadow-md hover:scale-105 hover:shadow-lg before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-[#0c0c0c] before:to-[rgb(18,66,28)] before:transition-all before:duration-300 before:ease-in-out before:z-[-1] before:rounded hover:before:left-0 font-medium hover:text-white"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                Book a Virtual Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* We've Got You Covered */}
      <section className="bg-[var(--primary)] text-white py-12">
        <div className="text-center mb-10">
          <h2
            className="text-2xl sm:text-3xl font-serif font-semibold"
            data-aos="zoom-in"
            data-aos-duration="2000"
          >
            We've Got You Covered
          </h2>
        </div>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
          {ourServices.map((resource, idx) => (
            <div key={idx} data-aos="zoom-in-up" data-aos-delay={idx * 150}>
              <div className="flex flex-col items-center group transform transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105">
                <div className="relative bg-[var(--primary)] rounded-full w-20 h-20 flex items-center justify-center mb-4 shadow-xl shadow-black/40 before:absolute before:inset-0 before:rounded-full before:bg-white/10 before:blur-xl">
                  <i className="text-2xl transition-all duration-300 scale-125 hover:text-4xl ">
                    {resource.icon}
                  </i>
                </div>
                <p className="text-sm font-medium">{resource.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default WeAreHereForYou;
