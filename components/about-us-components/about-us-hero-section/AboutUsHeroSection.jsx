import React from "react";

function AboutUsHeroSection() {
  return (
    <div className="relative w-full min-h-[50vh] overflow-hidden">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="/uploads/video1.mp4"
        autoPlay
        muted
        loop
      ></video>

      <div className="absolute w-full z-10 flex flex-col items-center justify-center h-full bg-black/30 bg-opacity-50 text-center px-4">
        {/* SVG icon - you can replace this with a react-icon if you want */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          className="mb-4"
        >
          <path
            d="M23.9996 37.4198C23.398 35.2892 19.9017 23.6982 9.40576 18.6663C20.0504 13.4816 23.9996 0 23.9996 0C23.9996 0 27.9489 13.4816 38.5935 18.6663C28.0975 23.6982 24.6012 35.2819 23.9996 37.4198Z"
            fill="#305D5D"
          />
          <path
            d="M0 25.8145C4.62163 42.1102 21.82 48.0002 21.82 48.0002C21.82 48.0002 13.2279 25.8145 0 25.8145Z"
            fill="#305D5D"
          />
          <path
            d="M47.9997 25.8145C34.5736 25.8145 26.1797 48.0002 26.1797 48.0002C26.1797 48.0002 43.3781 42.1102 47.9997 25.8145Z"
            fill="#305D5D"
          />
        </svg>

        <h1 className="text-4xl md:text-5xl font-thin uppercase tracking-wider text-black text-center">
          Jewelry Redefined
        </h1>

        <p className="text-sm md:text-base font-light mt-4 px-6 mx-auto text-black-400 text-center">
          We are pioneers. We are disruptors. We are innovators. Join us in
          transforming the jewelry industry for good.
        </p>
      </div>
    </div>
  );
}

export default AboutUsHeroSection;
