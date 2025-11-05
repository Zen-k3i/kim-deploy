"use client";
import Image from "next/image";
import React from "react";

const ForecastSection = () => {
  return (
    <section
      id="forecast"
      className="relative z-10 scroll-mt-12 "
    >
      <div className="absolute -z-1 top-8 left-0 w-[250px] h-[250px] bg-[#FF7EFD] blur-[128px] rounded-full"></div>
      <div className="absolute -z-1 top-96 right-64 w-[250px] h-[250px] bg-[#7EFFEA] blur-[128px] rounded-full"></div>
      <div className="absolute -z-1 bottom-12 left-1/2 -translate-x-1/2 lg:left-96 xl:left-[500px] w-[250px] h-[250px] bg-[#407BFF] blur-[128px] rounded-full"></div>
      {/* title and description */}
      <div className=" mx-auto text-center space-y-10 relative">
        {/* Heading */}
        <div className="space-y-2">
          <h2 className="text-4xl  font-bold">
            <span className="text-primary-500">
              Let’s Forecast For Future Planning
            </span>
          </h2>
          {/* Description */}
          <p className="text-3xl font-bold text-card-foreground leading-relaxed mx-auto">
            Don’t just look at what happened — predict what comes next
          </p>
        </div>
      </div>
      {/* line chart */}
      <div className="w-[60%] mx-auto flex justify-left items-center mt-10 ">
        <div className="flex flex-col justify-start items-start max-w-xl self-start relative">
          <h4 className="pl-8 text-xl font-semibold text-card-foreground">
            Predict future trends with AI-powered analytics
          </h4>
          <Image
            src="/landing-page/line_chart.svg"
            alt="Forecast Chart"
            width={600}
            height={320}
            className="w-full h-auto"
          />
          <Image
            src="/landing-page/right_string.svg"
            alt="String"
            width={80}
            height={200}
            className="absolute top-60 right-0 lg:-right-24"
          />
        </div>
      </div>

      {/* model performance */}
      <div className=" flex justify-end items-center w-[48%] mx-auto -mt-10">
        <div className="flex flex-col justify-start items-start self-start gap-y-6">
          <h4 className=" text-xl font-semibold text-card-foreground w-[200px] text-center">
            Identify growth opportunities and potential risks
          </h4>
          <Image
            src="/landing-page/model_performance.svg"
            alt="Forecast Chart"
            width={300}
            height={180}
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* trend direction */}
      <div className="w-[55%] mx-auto flex justify-end items-center mt-10 pr-30 ">
        <div className="flex flex-col justify-start items-start max-w-xl self-start relative">
          <Image
            src="/landing-page/trend_detection.svg"
            alt="Trend Detection"
            width={300}
            height={180}
            className="w-full h-auto"
          />
          <Image
            src="/landing-page/left_string.svg"
            alt="String"
            width={100}
            height={300}
            className="absolute top-38 left-0 lg:-left-32"
          />
        </div>
      </div>

      {/* key drivers */}
      <div className="w-[55%] mx-auto flex justify-left items-center -mt-50 ">
        <div className="flex flex-col justify-start items-start max-w-xl self-start">
          <h4 className="pl-2 text-xl font-semibold text-card-foreground w-[240px]  text-left mb-10">
            Make data-driven decisions with confidence
          </h4>
          <Image
            src="/landing-page/keydriver.svg"
            alt="Forecast Chart"
            width={400}
            height={220}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default ForecastSection;
