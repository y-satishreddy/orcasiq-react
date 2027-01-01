import React, { useState, useEffect } from "react";

const Certificate = ({ data }) => {
  const [showImage, setShowImage] = useState(false);
  const { image, heading, description, bulletPoints } = data;

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (showImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showImage]);

  return (
    <div className="w-full px-[5%] py-[4%] bg-white overflow-hidden">
      <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
        {/* Left Side (Certificate Preview) */}
        <div
          className="w-full md:w-1/2 flex flex-col items-center"
          data-aos="fade-right"
          data-aos-duration="1000"
        >
          <div className="relative w-full bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
            <img
              src={image}
              alt="Certificate Preview"
              className="w-full object-contain rounded-xl"
            />
          </div>
          <button
            className="mt-4 bg-black text-white text-sm px-6 py-2 rounded-lg shadow hover:bg-gray-800 transition"
            onClick={() => setShowImage(true)}
          >
            View Certificate
          </button>
        </div>

        {/* Right Side (Heading + Desc + Bullet points) */}
        <div
          className="w-full md:w-1/2 flex flex-col justify-center"
          data-aos="fade-left"
          data-aos-duration="1000"
        >
          <h2
            className="text-2xl md:text-3xl font-bold mb-4"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {heading}
          </h2>
          <p
            className="text-base mb-4 leading-relaxed text-gray-700"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {description}
          </p>
          <ul
            className="space-y-2 text-base"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            {bulletPoints.map((point, idx) => (
              <li
                key={idx}
                className="bg-gray-100 px-3 py-2 rounded-md shadow-sm hover:shadow-md transition border-l-4"
                style={{ borderColor: "#0A3A5E" }}
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Fullscreen Image Modal */}
      {showImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex flex-col overflow-auto">
          {/* Close button */}
          <button
            className="absolute top-6 right-6 text-white text-4xl z-50"
            onClick={() => setShowImage(false)}
          >
            &times;
          </button>

          {/* Centered image */}
          <div className="flex flex-1 items-center justify-center p-6">
            <img
              src={image}
              alt="Fullscreen Certificate"
              className="w-auto max-w-[95%] h-auto max-h-none rounded-lg border-4 border-white shadow-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Certificate;
