import Image from "next/image";
import Link from "next/link";
import React from "react";

function ContactUsHeader() {
  const contactMethods = [
    {
      id: "call",
      title: "Call",
      imageSrc: "/uploads/call.avif",
      alt: "Call",
      description: "Call us anytime at 800.691.0952.",
    },
    {
      id: "chat",
      title: "Chat",
      imageSrc: "/uploads/chat.avif",
      alt: "Chat",
      description:
        "Get 24/7 support when you live chat our jewelry specialists.",
    },
    {
      id: "text",
      title: "Text",
      imageSrc: "/uploads/text.avif",
      alt: "Text",
      description:
        "Our jewelry specialists are here for you 24/7 — text us at +1 415.520.6526.",
    },
  ];

  return (
    <>
      <div className="mx-0 my-2 lg:mx-[10px] px-2 sm:px-6 lg:px-0">
        <div className="mx-0 lg:mx-[10px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="text-xs text-gray-600" aria-label="breadcrumb">
            <ol className="flex flex-wrap items-center space-x-1 sm:space-x-2">
              <li className="flex items-center">
                <Link href="/" className="text-blue-600 hover:underline">
                  Home
                </Link>
                <span className="mx-1">/</span>
              </li>
              <li className="text-gray-500">Contact</li>
            </ol>
          </nav>
        </div>

        {/* Heading */}
        <h1
          className="text-center mb-6 mt-12 text-3xl md:text-[52px] font-normal"
          style={{ fontFamily: "'EB Garamond'" }}
        >
          Contact Us
        </h1>

        {/* Subtitle */}
        <div className="text-center">
          <p>
            We're here to help with any questions you may have! Our jewelry
            specialists are available 24/7.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="flex flex-col mt-12 md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
          {contactMethods.map(({ id, title, imageSrc, alt, description }) => (
            <div key={id} className="flex-1 text-center">
              <div className="flex justify-center items-center">
                <Image
                  width={300}
                  height={300}
                  src={imageSrc}
                  alt={alt}
                  className="w-20"
                />
              </div>
              <h2
                className="text-3xl font-semibold mb-2 mt-4"
                style={{ fontFamily: "'EB Garamond'" }}
              >
                {title}
              </h2>
              <p className="text-gray-700 mt-4">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ContactUsHeader;
