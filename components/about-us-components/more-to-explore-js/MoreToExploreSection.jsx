import Image from "next/image";
import Link from "next/link";
import React from "react";

function MoreToExploreSection() {
  const exploreItems = [
    {
      title: "Engagement Rings",
      image: "/uploads/explore_img1.jpg",
      link: "#",
    },
    {
      title: "Gemstone Rings",
      image: "/uploads/explore_img2.jpg",
      link: "#",
    },
    {
      title: "Wedding Rings",
      image: "/uploads/explore_img3.jpg",
      link: "#",
    },
    {
      title: "Fine Jewelry",
      image: "/uploads/explore_img4.jpg",
      link: "#",
    },
  ];

  return (
    <div className="section6 px-4 md:px-12">
      <h1 className="text-3xl font-bold mt-6 ms-4 mb-6">More to Explore</h1>

      <div className="container mx-auto px-3">
        <div className="flex flex-col md:flex-row md:justify-between md:gap-6 ml-2 md:ml-0">
          {exploreItems.map((item, idx) => (
            <Link
              key={idx}
              href={item.link}
              className="group block border-2 border-transparent hover:border-blue-500 p-2 transition-all duration-300 mb-6 md:mb-0 hover:shadow-lg "
            >
              <div className="overflow-hidden">
                <Image
                  width={400}
                  height={400}
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[480px] object-cover transition-all duration-300 hover:scale-110"
                />
              </div>
              <p className="mt-2 text-left font-bold text-black group-hover:text-[#004d46] transition-all duration-300">
                {item.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MoreToExploreSection;
