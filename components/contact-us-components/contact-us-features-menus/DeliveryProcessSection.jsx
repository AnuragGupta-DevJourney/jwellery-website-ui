import Image from "next/image";
import React from "react";

function DeliveryProcessSection() {
  const features = [
    { label: "FAQ", image: "uploads/faq.svg" },
    { label: "Find your ring size", image: "/uploads/size.svg" },
    { label: "Free Shipping", image: "/uploads/shipping.svg" },
    { label: "Return & Resize", image: "/uploads/return.svg" },
    { label: "Track your order", image: "/uploads/order.svg" },
  ];
  return (
    <div className="bg-[#004d46] mx-auto px-4 py-10 max-w-[90%]">
      <div className="flex flex-col md:flex-row justify-around items-center gap-6">
        {features.map((item, index) => (
          <div key={index} className="text-center">
            <Image
            width={300}
            height={300}
              src={item.image}
              alt={item.label}
              className="h-auto w-28 mx-auto"
            />
            <h2 className="text-white text-sm font-semibold mt-2">
              {item.label}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DeliveryProcessSection;
