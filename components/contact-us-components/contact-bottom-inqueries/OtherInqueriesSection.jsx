import Link from "next/link";
import React from "react";

function OtherInqueriesSection() {
  return (
    <div className="bg-[#004d46] mx-auto mt-24 mb-24 px-8 py-12 max-w-[90%]">
      <div className="text-center text-white space-y-4">
        <h1 className="text-4xl" style={{ fontFamily: "'EB Garamond', serif" }}>
          Other Inquiries
        </h1>
        <h3>
          <span className="font-semibold">Marketing:</span>{" "}
          <Link
            href="mailto:marketing@brilliantearth.com"
            className="underline hover:text-gray-200"
          >
            marketing@brilliantearth.com
          </Link>
        </h3>
        <h3>
          <span className="font-semibold">PR:</span>{" "}
          <Link
            href="mailto:pr@brilliantearth.com"
            className="underline hover:text-gray-200"
          >
            pr@brilliantearth.com
          </Link>
        </h3>
        <h3>
          <span className="font-semibold">Careers:</span>{" "}
          <Link
            href="mailto:jobs@brilliantearth.com"
            className="underline hover:text-gray-200"
          >
            jobs@brilliantearth.com
          </Link>
        </h3>
      </div>
    </div>
  );
}

export default OtherInqueriesSection;
