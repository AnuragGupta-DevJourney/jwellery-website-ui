"use client"

import Image from "next/image";
import React from "react";

function ContactFormSection() {

  return (
    <div className="w-full px-2 sm:px-3 md:px-4 lg:px-6 py-10 mt-20">
      <div className="flex flex-col md:flex-row gap-10 md:gap-12">
        {/* Left Side: Content and Form */}
        <div className="w-full md:w-1/2 md:pl-12">
          {/* Heading and Text */}
          <div className="mb-8">
            <h1
              className="text-3xl md:text-[38px] font-normal"
              style={{ fontFamily: "'EB Garamond'" }}
            >
              Email Us
            </h1>
            <p className="text-lg font-thin mt-4">
              Need assistance? Drop us a line and we'll make sure you're taken
              care of.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-8">
            {/* First + Last Name */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="relative w-full">
                <input
                  type="text"
                  id="fname"
                  name="fname"
                  required
                  className="peer w-full border-b border-black bg-transparent pt-8 pb-2 text-black placeholder-transparent focus:outline-none focus:border-black px-2"
                  placeholder="First Name"
                />
                <label
                  htmlFor="fname"
                  className="absolute left-2 top-2 text-black text-sm transition-all 
                    peer-placeholder-shown:top-8 peer-placeholder-shown:text-base 
                    peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-black"
                >
                  First Name <span className="text-black">*</span>
                </label>
              </div>

              <div className="relative w-full">
                <input
                  type="text"
                  id="lname"
                  name="lname"
                  required
                  className="peer w-full border-b border-black bg-transparent pt-8 pb-2 text-black placeholder-transparent focus:outline-none focus:border-black px-2"
                  placeholder="Last Name"
                />
                <label
                  htmlFor="lname"
                  className="absolute left-2 top-2 text-black text-sm transition-all 
                    peer-placeholder-shown:top-8 peer-placeholder-shown:text-base 
                    peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-black"
                >
                  Last Name <span className="text-black">*</span>
                </label>
              </div>
            </div>

            {/* Email */}
            <div className="relative w-full">
              <input
                type="email"
                id="email"
                name="email"
                required
                className="peer w-full border-b border-black bg-transparent pt-8 pb-2 text-black placeholder-transparent focus:outline-none focus:border-black px-2"
                placeholder="Email"
              />
              <label
                htmlFor="email"
                className="absolute left-2 top-2 text-black text-sm transition-all 
                  peer-placeholder-shown:top-8 peer-placeholder-shown:text-base 
                  peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-black"
              >
                Email <span className="text-black">*</span>
              </label>
            </div>

            {/* Phone */}
            <div className="relative w-full">
              <input
                type="text"
                id="phone"
                name="phone"
                className="peer w-full border-b border-black bg-transparent pt-8 pb-2 text-black placeholder-transparent focus:outline-none focus:border-black px-2"
                placeholder="Phone No."
              />
              <label
                htmlFor="phone"
                className="absolute left-2 top-2 text-black text-sm transition-all 
                  peer-placeholder-shown:top-8 peer-placeholder-shown:text-base 
                  peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-black"
              >
                Phone No.
              </label>
            </div>

            {/* Message */}
            <div className="w-full pt-4">
              <label
                htmlFor="message"
                className="block text-black text-sm mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="6"
                required
                className="w-full border border-black text-base text-black placeholder-gray-500 bg-transparent px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black resize-none"
              ></textarea>
            </div>

            {/* Checkbox */}
            <div className="flex items-center gap-3 pt-2">
              <input
                type="checkbox"
                id="agree"
                name="agree"
                className="w-5 h-5 border border-black rounded-sm"
              />
              <label htmlFor="agree" className="text-xs text-black">
                Send me updates on new styles and special offers.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-[#004d46] text-white px-10 py-4 mt-6 text-lg tracking-wider"
            >
              Request Info
            </button>
          </form>
        </div>

        {/* Right Side: Image */}
        <div className="w-full md:w-1/2 mt-10 md:mt-0 md:pr-12">
          <Image
          width={500}
          height={500}
            src="/uploads/contact.webp"
            alt="Contact"
            className="w-full aspect-[6/6] object-cover shadow-xl"
          />
        </div>
      </div>
    </div>
  );
}

export default ContactFormSection;
