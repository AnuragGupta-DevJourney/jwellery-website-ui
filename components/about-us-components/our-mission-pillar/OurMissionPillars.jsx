import React from "react";

function OurMissionPillars() {
  const pillars = [
    {
      title: "Transparency",
      image: "uploads/mission_img1.jpg",
      alt: "Ethically sourced gemstones",
      description:
        "We know where our precious metals and gemstones come from and how our jewelry is made. And we share that information with you — so you can feel good about the jewelry you're wearing.",
      link: "#",
    },
    {
      title: "Sustainability",
      image: "uploads/mission_img2.jpg",
      alt: "Sustainable jewelry materials",
      description:
        "We use repurposed and sustainable materials, apply energy-efficient practices, and minimize our carbon footprint.",
      link: "#",
    },
    {
      title: "Compassion",
      image: "uploads/mission_img3.jpg",
      alt: "Jewelry craftspeople at work",
      description:
        "We care about and are committed to our communities, our employees, and the people who help to bring our jewelry to life.",
      link: "#",
    },
    {
      title: "Inclusivity",
      image: "uploads/mission_img4.jpg",
      alt: "Diverse team creating jewelry",
      description:
        "We support and invest in our diverse teams to ensure every employee knows that they belong, and our designs are always crafted with inclusivity in mind.",
      link: "#",
    },
  ];

  return (
    <div className="info bg-[#004d46] py-16 px-6 md:px-12">
      {/* Top Heading */}
      <h2
        className="text-3xl text-white font-light text-center mx-auto max-w-[790px] leading-snug"
        style={{ fontFamily: "Avenir Book" }}
      >
        Our Mission to cultivate a more transparent, sustainable, compassionate,
        and inclusive jewelry industry has been at the core of everything we do
        from day one. It's in our DNA.
      </h2>

      {/* Subheading */}
      <h1 className="text-white text-center mt-24 text-3xl font-semibold">
        Our Mission Pillars
      </h1>

      {/* Pillars Grid */}
      <div className="mt-8 flex justify-center flex-col md:flex-row items-stretch gap-8 md:gap-12 max-w-6xl mx-auto px-4">
        {pillars.map((pillar, index) => (
          <div key={pillar.title} className="flex">
            <div className="flex flex-col md:flex-row md:items-stretch">
              <div className="flex flex-col items-center text-center max-w-xs md:px-4 space-y-6">
                <img
                  src={pillar.image}
                  alt={pillar.alt}
                  className="w-full h-48 mb-2 object-cover"
                />
                <h3 className="text-3xl text-white uppercase font-medium">
                  {pillar.title}
                </h3>
                <p className="text-md text-white text-left mt-2">
                  {pillar.description}
                </p>
                <a
                  href={pillar.link}
                  className="mt-4 text-sm text-white font-medium underline hover:text-primary transition"
                >
                  Learn More
                </a>
              </div>
            </div>
            {index < pillars.length - 1 && (
              <span className="border-r self-center h-11/12 mx-auto bg-white/60 border-white/60"></span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default OurMissionPillars;
