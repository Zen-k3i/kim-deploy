"use client";
import Image from "next/image";
import React from "react";

const FooterSection = () => {
  return (
    <footer className="bg-white">
      {/* Gradient Line */}
      <div className="h-1 bg-gradient-to-r from-[#7688FF] via-[#DAA2FF] to-[#FFB7B7] mx-auto w-[90%] relative">
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-between">
          <div className="h-4 w-4 rounded-full bg-[#7688FF]"></div>
          <div className="h-4 w-4 rounded-full bg-[#FFB7B7]"></div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start gap-12">
          {/* Left Content - Branding */}
          <div className="flex-1 flex-col">
            {/* Logo */}

            <div className="flex items-center gap-2 sm:gap-3 mb-6">
              <Image
                src="/SQLyst-logo.png"
                alt="SQLyst"
                width={110}
                height={110}
              />
            </div>

            {/* Description */}
            <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-md">
              SQLyst transforms the way you interact with data — from query to
              insight, all in one platform.
            </p>
          </div>

          {/* Right Content - Navigation */}
          <div className="flex flex-col sm:flex-row gap-8 md:gap-16 lg:gap-20">
            <a
              href="#home"
              className="relative text-gray-800 font-medium text-lg hover:text-blue-600 transition-colors group inline-block"
            >
              <span className="relative z-10 inline-block">Home</span>
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
            </a>
            <a
              href="#chat"
              className="relative text-gray-800 font-medium text-lg hover:text-blue-600 transition-colors group inline-block"
            >
              <span className="relative z-10 inline-block">Chat</span>
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
            </a>
            <a
              href="#report"
              className="relative text-gray-800 font-medium text-lg hover:text-blue-600 transition-colors group inline-block"
            >
              <span className="relative z-10 inline-block">Report</span>
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
            </a>
            <a
              href="#forecast"
              className="relative text-gray-800 font-medium text-lg hover:text-blue-600 transition-colors group inline-block"
            >
              <span className="relative z-10 inline-block">Forecast</span>
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="border-t border-gray-200"></div>
    </footer>
  );
};

export default FooterSection;
