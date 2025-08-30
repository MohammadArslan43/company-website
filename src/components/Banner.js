import React from "react";

const Banner = () => {
  return (
    <div className="relative w-full h-[400px] sm:h-[450px] md:h-[550px] lg:h-[650px]">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y3liZXJzZWN1cml0eXxlbnwwfHwwfHx8MA%3D%3D"
        alt="Banner"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center text-white p-4 sm:p-6">
        {/* Text */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">
          Welcome to CyberSecure 🔒
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-4 sm:mb-6 max-w-2xl">
          Protect your data, stay safe, and explore the world of security
        </p>

        {/* Button */}
        <button className="bg-white text-black px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
          Start Now
        </button>
      </div>
    </div>
  );
};

export default Banner;
