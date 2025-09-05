import Image from "next/image";
import React from "react";

function OurBeginningSection() {
  return (
    <div className="about px-6 py-10">
      <div className="flex flex-col md:flex-row items-start justify-start gap-8">
        {/* Left: Text */}
        <div className="w-full  pr-4">
          <h1 className="text-4xl md:text-5xl text-black">Our Beginning</h1>
          <div className="leading-loose h-1 my-4 bg-[#004d46] w-3/12  pr-4 max-w-3xl ">
          </div>

          <div className="leading-loose pt-6 pb-6 pr-4 max-w-3xl">
            <div className="first mb-1 text-gray-700">
              In 2004, Co-Founder and CEO Beth Gerstein couldn’t find a diamond
              engagement ring that was ethical, sustainable, and traceable. She
              wanted the sparkling symbol of her commitment to represent more
              than love; the perfect piece would also respect the planet and
              protect its future.
            </div>

            <div className="second mb-4 pl-6 text-gray-700">
              Since that first step twenty years ago, we've revolutionized the
              way jewelry is sourced, crafted, sold, and worn. We do not
              compromise between quality and conscience – and neither do our
              customers.
            </div>
          </div>
        </div>

        {/* Right: Image & Quote */}
        <div className="w-full mr-8">
          <Image
            width={300}
            height={300}
            className="object-cover shadow-lg w-full "
            src="/uploads/img1.webp"
            alt="Brilliant Earth"
          />

          <h2 className="mt-4 text-gray-800 font-normal text-left">
            “We started Brilliant Earth in 2005 to raise the ethical standards
            of the diamond industry and to create a new way to buy beautiful
            fine jewelry.”
          </h2>

          <span className="block ml-6 mt-4 text-gray-700 font-thin text-right mr-5">
            — Beth Gerstein, CEO & Co-Founder
          </span>
        </div>
      </div>
    </div>
  );
}

export default OurBeginningSection;
