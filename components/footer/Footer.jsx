import Link from "next/link";
import React from "react";
import {
  FaYoutube,
  FaInstagram,
  FaFacebook,
  FaPinterest,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-white text-gray-800 mt-10 border-t border-gray-200 w-full">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-sm max-sm:grid-cols-1">
        {/* About */}
        <div>
          <h3 className="font-semibold mb-4 uppercase tracking-wide text-gray-900">
            About
          </h3>
          <ul className="space-y-2">
            <li>
              <Link href="#" className="hover:text-teal-700">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Our Mission
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Responsible Sourcing
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Sustainability Goals
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Our People
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Reviews
              </Link>
            </li>
          </ul>
        </div>

        {/* Orders */}
        <div>
          <h3 className="font-semibold mb-4 uppercase tracking-wide text-gray-900">
            Orders
          </h3>
          <ul className="space-y-2">
            <li>
              <Link href="#" className="hover:text-teal-700">
                Track Your Order
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Free 30 Day Returns
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Free Shipping
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Lifetime Warranty
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="font-semibold mb-4 uppercase tracking-wide text-gray-900">
            Customer Service
          </h3>
          <ul className="space-y-2">
            <li>
              <Link href="#" className="hover:text-teal-700">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Financing
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Diamond Upgrade
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Promo Codes
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-4 uppercase tracking-wide text-gray-900">
            Contact
          </h3>
          <ul className="space-y-2">
            <li>
              <Link href="#" className="hover:text-teal-700">
                Live Chat
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Book Appointment
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Stores
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                Email Us
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-teal-700">
                800.691.0952
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold mb-4 uppercase tracking-wide text-gray-900">
            Sign Up
          </h3>
          <form className="flex">
            <input
              type="email"
              placeholder="Your Email Address"
              className="p-2 border border-gray-300 rounded-l w-full focus:outline-none"
            />
            <button className="bg-teal-700 px-4 text-white rounded-r hover:bg-teal-800">
              →
            </button>
          </form>
          <div id="social-media-links" className="flex space-x-4 mt-4 text-gray-600">
            <Link
              href="#"
              className="hover:text-teal-700 transition-all duration-300 hover:rotate-[360deg] hover:scale-125 "
            >
              <FaYoutube size={20} />
            </Link>
            <Link
              href="#"
              className="hover:text-teal-700 transition-all duration-300 hover:rotate-[360deg] hover:scale-125"
            >
              <FaInstagram size={20} />
            </Link>
            <Link
              href="#"
              className="hover:text-teal-700 transition-all duration-300 hover:rotate-[360deg] hover:scale-125"
            >
              <FaFacebook size={20} />
            </Link>
            <Link
              href="#"
              className="hover:text-teal-700 transition-all duration-300 hover:rotate-[360deg] hover:scale-125"
            >
              <FaPinterest size={20} />
            </Link>
            <Link
              href="#"
              className="hover:text-teal-700 transition-all duration-300 hover:rotate-[360deg] hover:scale-125"
            >
              <FaTwitter size={20} />
            </Link>
            <Link
              href="#"
              className="hover:text-teal-700 transition-all duration-300 hover:rotate-[360deg] hover:scale-125"
            >
              <FaLinkedin size={20} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center py-6 border-t border-gray-200 text-xs text-gray-500">
        © 2025 Brilliant Earth. All Rights Reserved. |
        <Link href="#" className="hover:text-teal-700 ml-1">
          Terms &amp; Conditions
        </Link>{" "}
        |
        <Link href="#" className="hover:text-teal-700 ml-1">
          Privacy Policy
        </Link>{" "}
        |
        <Link href="#" className="hover:text-teal-700 ml-1">
          Do Not Sell Or Share My Personal Information
        </Link>{" "}
        |
        <Link href="#" className="hover:text-teal-700 ml-1">
          Sitemap
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
