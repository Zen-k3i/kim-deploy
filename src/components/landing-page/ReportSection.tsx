"use client";
import React from "react";
import Image from "next/image";

const ReportSection = () => {
  const features = [
    {
      title: "Drag & Drop",
      description: "Position your visuals anywhere you want.",
    },
    {
      title: "Resizing",
      description: "You are in charge of every visual in your reports.",
    },
    {
      title: "Generate & Pin",
      description:
        "Get your visuals from our AI model and pin them to your reports.",
    },
  ];

  return (
    <section id="report" className="bg-white scroll-mt-12 ">
      <div className="w-[70%] mx-auto relative z-10">
        <div className="absolute -z-1 -bottom-96 left-0 lg:-left-20 xl:-left-40 2xl:-left-80 w-[400px] h-[400px] bg-[#E2FFD4] blur-[256px] rounded-full"></div>
        <div className=" grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className=" order-2 lg:order-1 bg-gray-50 p-16 rounded-3xl">
            {/* Header */}
            <div className="mb-12">
              <p className="text-blue-600 font-extrabold text-4xl mb-3">
                Customize
              </p>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Your Reports
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed lg:leading-[38px] lg:w-[90%]">
                Personalize you reports with our customization features.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  {/* Checkmark */}
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-600">
                      <svg
                        className="h-4 w-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed lg:leading-[38px] lg:w-[80%]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Preview */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end h-full items-start">
            <Image
              src="/landing-page/edit-report.svg"
              alt="Report customization preview"
              width={700}
              height={700}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportSection;
