import Link from "next/link";
import React from "react";

function MoreAboutOurMissionSection() {
  const missionLinks = [
    { label: "About", href: "#about" },
    { label: "Mission", href: "#mission" },
    { label: "Transparency", href: "#transparency" },
    { label: "Sustainability", href: "#sustainability" },
    { label: "Compassion", href: "#compassion" },
    { label: "Inclusion", href: "#inclusion" },
  ];

  return (
    <div className="section5 bg-[var(--primary)] py-20 px-4 md:px-12">
      <h1 className="text-center text-white uppercase text-3xl font-semibold">
        More About Our Mission
      </h1>

      <ul className="capitalize text-lg text-white grid grid-cols-3 gap-y-8 gap-x-6 justify-items-center mt-8 md:flex md:justify-center md:space-x-4 md:gap-0">
        {missionLinks.map((link, index) => (
          <li
            key={link.label}
            className="relative flex items-center justify-center min-w-[100px]"
          >
            <Link href={link.href} className="whitespace-nowrap pr-5">
              {link.label}
            </Link>
            {/* Separator — skip for every 3rd element in grid or last in flex */}
            {index !== missionLinks.length - 1 &&
              index !== 2 &&
              index !== 5 && (
                <span className="absolute top-1/2 right-0 h-6 w-px bg-[#2ea099] -translate-y-1/2"></span>
              )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MoreAboutOurMissionSection;
