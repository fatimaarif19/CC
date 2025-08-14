import React from "react";

export default function Join() {
  return (
    <section className="min-h-screen bg-[#1e1e1e] flex flex-col items-center text-center pt-28 px-4">
      {/* Heading */}
      <h1 className="text-6xl font-extrabold text-[#c1ff72] drop-shadow-[0_0_10px_#adff2f] mb-4">
        JOIN US
      </h1>

      {/* Stats */}
      <p className="text-white font-bold text-lg mb-12">
        40+ Members. 30+ Alumni. 8 Eventful Years. Infinite Knowledge.
      </p>

      {/* Buttons */}
      <div className="flex flex-col gap-4 w-full max-w-md">
        {[
          "BECOME A CLUB MEMBER BY APPLYING",
          "ATTEND OUR EVENTS & WORKSHOPS",
          "PARTICIPATE IN OUR COMPETITIONS",
          "WRITE ARTICLES FOR OUR MAGAZINE",
        ].map((label, index) => (
          <button
            key={index}
            className="bg-[#c1ff72] text-black font-bold py-3 rounded-full text-lg hover:scale-105 hover:shadow-[0_0_20px_#adff2f] transition-all"
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
