import React from "react";

function ForeverForword() {

  const forwardItems = [
    {
      title: "Repurposed Metals",
      description:
        "Today, 99% of our gold and 95% of our silver are repurposed. By the end of 2025, 100% will be repurposed or Fairmined.",
    },
    {
      title: "Circularity",
      description:
        "Recycled and repurposed materials. Timeless designs. Lifetime warranties. And trade-in programs that give your jewelry new life.",
    },
    {
      title: "Zero Waste",
      description:
        "No single-use plastics by 2050. Zero waste in showrooms and offices by 2033.",
    },
    {
      title: "Net Zero",
      description:
        "Our company-wide emission reduction targets have been validated by the Science Based Targets initiative.",
    },
  ];

  return (
    <div className="info1 py-16 px-6 md:px-12">
      {/* Header */}
      <div className="text-center">
        <h1
          className="font-bold mb-6 text-2xl md:text-3xl"
          style={{ fontFamily: "Avenir Heavy" }}
        >
          FOREVER FORWARD
        </h1>

        <h2
          className="text-2xl md:text-3xl text-black text-center mx-auto max-w-[890px] leading-snug"
          style={{ fontFamily: "EB Garamond", fontWeight: 200 }}
        >
          We take pride in our successes and focus on the future. We constantly
          look for new ways to push our Mission forward, leading the industry to
          greater heights by setting ambitious goals — and achieving them.
        </h2>
      </div>

      {/* Grid */}
      <div className="mt-8 flex flex-col md:flex-row justify-center items-stretch gap-6 md:gap-8 max-w-5xl mx-auto px-4">
        {forwardItems.map((item, index) => (
          <div key={item.title} className="flex">
            <div className="flex flex-col md:flex-row items-center md:items-stretch">
              <div className="flex flex-col items-center text-center max-w-xs md:px-4 space-y-4">
                <h3
                  className="text-2xl text-black uppercase mt-2"
                  style={{ fontFamily: "EB Garamond", fontWeight: "bold" }}
                >
                  {item.title}
                </h3>
                <p className="text-base text-black text-left mt-2">
                  {item.description}
                </p>
              </div>
            </div>
            {index < forwardItems.length - 1 && (
              <div className="border-r self-center h-11/12 mx-auto bg-red-700 border-red-700"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ForeverForword;
