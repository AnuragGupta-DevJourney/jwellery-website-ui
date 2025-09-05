import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

function VisitShowroomSection() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

const locations = [
  "Atlanta - Alpharetta",
  "Austin",
  "Baltimore",
  "Birmingham",
  "Boston - Back Bay",
  "Boston - Chestnut Hill",
  "Boston - Seaport District",
  "Charlotte",
  "Chicago - Gold Coast",
  "Chicago - West Loop",
  "Columbus",
  "Dallas - Southlake",
  "Dallas - West Village",
  "Denver",
  "Edina",
  "Houston", // Fixed typo from "Hiuston"
  "Los Angeles - Pasadena",
  "Los Angeles - Santa Monica",
  "Los Angeles - West Hollywood",
  "Miami",
  "Nashville",
  "New York - Brooklyn",
  "New York - Flatiron"
];

  return (
    <section className="mt-20 px-4">
      <h1
        className="text-3xl md:text-[38px] text-center font-normal"
        style={{ fontFamily: "EB Garamond" }}
      >
        Visit a Showrooms
      </h1>

      <div className="text-center mt-6 text-md font-thin max-w-3xl mx-auto">
        <p>
          Schedule a personalized jewelry consultation at one of our stores to
          discover the perfect ethically sourced fine jewelry piece for your
          milestone moments.
        </p>
      </div>

      <div className="w-full flex flex-col md:flex-row mt-20 gap-6 items-start md:items-start">
        {/* Left Side Image */}
        <div className="flex-shrink-0 w-full md:w-[700px] md:ml-12">
          <Image
            width={500}
            height={500}
            src="/uploads/showroom.avif"
            alt="Showroom"
            className="w-full h-auto md:h-[500px] object-cover"
          />
        </div>

        {/* Right Side: Locations + Dropdown */}
        <div className="text-sm text-gray-950 md:ml-12 w-full md:w-1/2 text-center md:text-left ">
          <div className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start max-w-8/12 max-sm:max-w-full">
            {locations.map((location, idx) => (
              <span key={idx} className="mb-2">
                <Link href="#" className="underline">
                  {location}
                </Link>
                {idx < locations.length - 1 && <span className="mx-1">|</span>}
              </span>
            ))}
          </div>

          {/* Dropdown Button */}
          <div className="relative inline-block text-left">
            <button
              onClick={toggleDropdown}
              className="bg-[#004d46] text-white px-6 py-3 mt-6 text-base tracking-wide flex items-center justify-between gap-2"
            >
              Book an Appointment
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute mt-2 w-full bg-gray-100 shadow-lg z-10">
                <Link
                  href="#"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
                >
                  Book a Store Appointment
                </Link>
                <Link
                  href="#"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
                >
                  Book a Virtual Appointment
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default VisitShowroomSection;
