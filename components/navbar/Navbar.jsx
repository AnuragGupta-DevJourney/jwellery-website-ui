"use client";

import React, { useState } from "react";

import { GrClose } from "react-icons/gr";

import { FaRegUser } from "react-icons/fa6";
import {
  FaRegHeart,
  FaSearch,
  FaShoppingBag,
  FaChalkboardTeacher,
  FaBars,
} from "react-icons/fa";
import Link from "next/link";
import { IoCloseSharp } from "react-icons/io5";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const navBarMenus = [
    { title: "ENGAGEMENT RINGS", link: "/products" },
    { title: "WEDDING RINGS", link: "#" },
    { title: "DIAMONDS", link: "#" },
    { title: "GEMSTONES", link: "#" },
    { title: "JEWELRY", link: "#" },
    { title: "GIFTS", link: "#" },
    { title: "ABOUT", link: "/about" },
  ];

  return (
    //  //relative
    <header className="bg-white shadow w-full ">
      {/* Top Info Bar */}
      <div className="bg-[var(--primary)] text-white text-sm py-2 px-4 text-center">
        <p>
          <strong>ENDS SOON!</strong> Receive up to $1,000 in Jewelry Value With
          All Purchases. Use code <strong>GIVEAWAY</strong> in the cart.
        </p>
      </div>

      {/* Utility + Nav */}
      <div className="max-w-7xl mx-auto flex justify-between items-center py-3 px-6">
        {/* Left Utility */}
        <div className="hidden md:flex items-center space-x-8 text-[15px]">
          <Link href="/contact" className="hover:text-teal-700">
            800.691.0952
          </Link>
          <Link href="#" className="hover:text-teal-700">
            Stores
          </Link>
          <Link
            href="#"
            className="flex items-center space-x-2 hover:text-teal-700"
          >
            <i>
              <FaChalkboardTeacher />
            </i>
            <span>Virtual Appointment</span>
          </Link>
        </div>

        {/* Logo */}
        <div className="flex items-center justify-center md:justify-start">
          <Link href="/">
            <img
              src="/assets/images/logo1.png"
              alt="Brilliant Earth"
              className="h-6 md:h-8"
            />
          </Link>
        </div>

        {/* Right Icons + Hamburger */}
        <div className="flex items-center space-x-6 text-[16px]">
          <Link href="#" className="hover:text-teal-700">
            <i>
              {" "}
              <FaSearch />{" "}
            </i>
          </Link>
          <Link href="#" className="hover:text-teal-700">
            <i>
              <FaRegUser />{" "}
            </i>
          </Link>
          <Link href="#" className="hover:text-teal-700">
            <i>
              <FaRegHeart />{" "}
            </i>
          </Link>
          <Link href="#" className="hover:text-teal-700">
            <i>
              <FaShoppingBag />{" "}
            </i>
          </Link>
          <button
            onClick={toggleMenu}
            className="md:hidden text-2xl focus:outline-none"
          >
            <i id="menu-icon">
              <FaBars />
            </i>
          </button>
        </div>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex justify-center mt-4 pb-3 ">
        <ul className="flex space-x-10 text-[15px] font-light text-gray-800">
          {navBarMenus.map((menu, index) => {
            const { link, title } = menu;
            return (
              <li key={index}>
                <Link
                  href={link}
                  className="hover:text-teal-700 font-normal"
                  id="nav-link"
                >
                  {title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile Nav */}
      {/* menuOpen &&  */}
      {
        <div
          className={` ${
            menuOpen ? "-translate-x-[0%]" : "-translate-x-[100%]"
          } md:hidden mt-4  pt-4 space-y-3 text-left px-6 transition-all duration-200 absolute  z-50 bg-white w-full top-20 min-h-full shadow-lg`}
        >
          <ul className="space-y-4">
            {navBarMenus.map((menu, index) => {
              const { link, title } = menu;
              return (
                <li key={index}>
                  <Link
                    onClick={() => setMenuOpen(false)}
                    href={link}
                    className="hover:text-teal-700 font-normal"
                  >
                    {title}
                  </Link>
                </li>
              );
            })}

            <li>
              <button
                onClick={ () => setMenuOpen(false)}
              className="absolute top-2 p-1 rounded bg-slate-200 right-5">
                <i>
                  <IoCloseSharp fontSize={24} />
                </i>
              </button>
            </li>
          </ul>
        </div>
      }
    </header>
  );
}

export default Navbar;
