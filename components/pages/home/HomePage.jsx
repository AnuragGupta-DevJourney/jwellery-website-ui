"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import Link from "next/link";

import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS CSS
import LandingPageBanner from "@/components/landing-page-banner/LandingPageBanner";
import JewelryCategory from "@/components/jewelry-category/JewelryCategory";
import DiamondShape from "@/components/diamond-by-shape/DiamondShape";
import PopularEngagementRing from "@/components/popular-engagement-ring/PopularEngagementRing";
import MustHaveRing from "@/components/our-must-have-ring-section/MustHaveRing";
import TwentyYearsOfYes from "@/components/20-years-of-yes-section/TwentyYearsOfYes";
import WeAreHereForYou from "@/components/we-are-here-for-you-with-bottom-services/WeAreHereForYou";
import TwentyYearOfMission from "@/components/20-years-of-mission/TwentyYearOfMission";

function HomePage() {
  useEffect(() => {
    AOS.init({
      disable: false,
      // Optional: Configure global settings like duration, easing, etc.
      //   duration: 1000,
      once: true, // Animation only happens once per element
    });
  }, []);

  return (
    <main id="main" className="w-full px-8 max-sm:px-3 mx-auto">
      {/* landing page banner components start here */}
      <LandingPageBanner />
      {/* landing page banner components end her */}

      {/* JEWELLRY BY CATEGORY COMPONENT START HERE*/}
      <JewelryCategory />
      {/* JEWELLRY BY CATEGORY COMPONENT END HERE */}

      {/* Diamonds by Shape components start here */}
      <DiamondShape />
      {/* Diamonds by Shape components end here */}

      {/* Market Image Section */}
      <section>
        <Image
          width={1000}
          height={1000}
          src="/assets/images/giveaway.webp"
          alt="Giveaway Banner"
          className="w-full h-auto mb-6"
          data-aos="fade-up"
          data-aos-delay="500"
        />
      </section>

      {/* Popular Engagement and Additonal Rings of Our must have rings section start here */}
      <PopularEngagementRing />
      <MustHaveRing />
      {/* Popular Engagement and Additonal Rings of Our must have rings section Rings end here */}

      {/* 20 Years of Yes Section component start here */}
      <TwentyYearsOfYes />
      {/* 20 Years of Yes Section component start end here */}

      {/* We're Here for You, In Person and Online & We've Got You Covered components start here */}
      <WeAreHereForYou />
      {/* We're Here for You, In Person and Online & We've Got You Covered components end here */}

      {/* 20 years of our mission section components start here */}
      <TwentyYearOfMission />
      {/* 20 years of our mission section components end here */}
    </main>
  );
}

export default HomePage;
