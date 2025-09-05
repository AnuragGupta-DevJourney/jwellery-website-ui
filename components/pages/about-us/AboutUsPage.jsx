"use client";

import AboutUsHeroSection from "@/components/about-us-components/about-us-hero-section/AboutUsHeroSection";
import BrillientEarthDifferenceSection from "@/components/about-us-components/brilliant-earth-difference/BrillientEarthDifferenceSection";
import ForeverForword from "@/components/about-us-components/forever-forword/ForeverForwordSection";
import MoreAboutOurMissionSection from "@/components/about-us-components/more-about-our-mission/MoreAboutOurMissionSection";
import MoreToExploreSection from "@/components/about-us-components/more-to-explore-js/MoreToExploreSection";
import OurBeginningSection from "@/components/about-us-components/Our-beginning-section/OurBeginningSection";
import OurMissionPillars from "@/components/about-us-components/our-mission-pillar/OurMissionPillars";
import Link from "next/link";
import React from "react";

function AboutUsPage() {
  const navItems = [
    { label: "About", href: "#about" },
    { label: "Mission", href: "#mission" },
    { label: "Transparency", href: "#transparency" },
    { label: "Sustainability", href: "#sustainability" },
    { label: "Compassion", href: "#compassion" },
    { label: "Inclusion", href: "#inclusion" },
  ];

  return (
    <>
      {/* about us hero section start here*/}
      <AboutUsHeroSection />
      {/* about us hero section end here */}

      {/* menus start here */}
      <div className="list bg-[#094646] w-full px-0 my-0 hidden md:block">
        <ul className="custom-list text-white flex justify-center gap-4 py-4">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      {/* menus end here */}

      {/* OUR BEGINNING START HERE */}
      <OurBeginningSection />
      {/* OUR BEGINNING END HERE */}

      {/* our mission 4 pillars  start here*/}
      <OurMissionPillars />
      {/* our mission 4 pillars end here */}

      {/* FOREEVER FORWORD SECTION START HERE  */}
      <ForeverForword />
      {/* FOREEVER FORWORD SECTION END HERE  */}

      {/* BRILLIANT EARTH DIFFERENE AND EXPRIENCE SECTION START HERE */}
      <BrillientEarthDifferenceSection />
      {/* BRILLIANT EARTH DIFFERENE AND EXPRIENCE SECTION END HERE */}

      <MoreAboutOurMissionSection />

      {/* MORE TO EXPLORE SECTION START HERE */}
      <MoreToExploreSection />
      {/* MORE TO EXPLORE SECTION END HERE */}
    </>
  );
}

export default AboutUsPage;
