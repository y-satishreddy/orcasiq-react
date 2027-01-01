import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Tools = ({ data }) => {
  const {
    sectionTitle,
    sectionDescription,
    leftCards,
    rightInfo: { title: sideTitle, description: sideDescription, points: sidePoints },
  } = data;

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className="benefits px-[5%] py-[2%] mt-3 flex flex-col gap-4 overflow-x-hidden">
      {/* Section Title */}
      <h2 className="text-black font-semibold text-2xl md:text-3xl">
        {sectionTitle}
      </h2>
      <p className="text-sm md:text-base text-gray-700 leading-relaxed text-justify">
        {sectionDescription}
      </p>

      {/* Cards & Side Info Section */}
      <div className="modules-main flex flex-col md:flex-row items-stretch w-full gap-6 mt-4">
        
        {/* Left Cards Section */}
        <div
          className="modules-main-part_one flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5"
          data-aos="fade-right"
        >
          {leftCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 flex flex-col gap-3 shadow-md h-full hover:shadow-lg transition"
            >
              <img src={card.icon} alt="logo" className="h-[36px] w-[36px]" />
              <h3 className="text-black font-medium text-lg md:text-xl">
                {card.title}
              </h3>
              <p className="text-xs md:text-sm text-left text-gray-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Unique Right Info Section with #0A3A5E Gradient */}
        <div
          className="modules-main-part_two flex-1 relative bg-gradient-to-br from-[#0A3A5E] to-[#136a8a] text-white rounded-2xl p-6 md:p-8 shadow-xl overflow-hidden"
          data-aos="fade-left"
        >
          {/* Decorative Background Effects */}
          <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-28 h-28 bg-white/5 rounded-full blur-3xl"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col h-full">
            <h2 className="font-semibold text-xl md:text-2xl mb-2">
              {sideTitle}
            </h2>
            <p className="text-xs md:text-sm text-gray-200 mb-5 leading-relaxed text-justify">
              {sideDescription}
            </p>

            {/* Stylish Points */}
            <ul className="space-y-3">
              {sidePoints.map((point, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 bg-white/10 px-3 py-2 rounded-lg hover:bg-white/20 transition"
                >
                  <div className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-[#0A3A5E] font-bold text-xs">
                    {index + 1}
                  </div>
                  <span className="text-xs md:text-sm text-gray-100 leading-snug">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tools;
