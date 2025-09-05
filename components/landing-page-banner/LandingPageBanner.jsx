import Image from "next/image";
import Link from "next/link";
import React from "react";

function LandingPageBanner() {
  const bannerDetails = [
    {
      images: "/assets/images/banner1.webp",
      alt: "Award-Winning Rings",
      title: "Award-Winning Rings",
      linkText: "Shop Engagement Rings",
      href: "product.html",
      aosAnimationName: "zoom-out-right",
    },
    {
      images: "/assets/images/banner2.webp",
      alt: "Best-Selling Jewelry",
      title: "Best-Selling Jewelry",
      linkText: "Shop Now",
      href: "#",
      aosAnimationName: "zoom-out-left",
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-0 w-full overflow-hidden">
      {bannerDetails.map((banner, idx) => (
        <div
          key={idx}
          className="relative group overflow-hidden"
          data-aos={banner.aosAnimationName}
        >
          <Image
            width={300}
            height={300}
            src={banner.images}
            alt={banner.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition duration-300" />

          <div
            className="absolute inset-0 flex flex-col justify-center items-center px-6 sm:px-10 text-white"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold mb-4">
              {banner.title}
            </h2>
            <>
              <Link
                href={banner.href}
                className="px-8 py-1.5 bg-[var(--cta-hover)] hover:bg-[var(--cta)] my-3 flex items-center justify-center rounded-xl cursor-pointer relative overflow-hidden transition-all duration-500 ease-in-out shadow-md hover:scale-105 hover:shadow-lg before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-[#009b49] before:to-[rgb(105,184,141)] before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-xl hover:before:left-0 text-[#fff] font-medium"
              >
                {banner.linkText}
              </Link>
            </>
          </div>
        </div>
      ))}
    </section>
  );
}

export default LandingPageBanner;
