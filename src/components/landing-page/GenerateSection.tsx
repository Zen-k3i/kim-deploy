"use client";
import { Images } from "lucide-react";
import Image from "next/image";
import React from "react";

const GenerateSection = () => {
  return (
    <section
      id="generate"
      className="relative z-10 scroll-mt-12"
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <div className="space-y-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
            <span className="text-blue-600">Generate Reports</span>
          </h2>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
            With a Single Click
          </h2>
        </div>

        {/* Description */}
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed lg:leading-[1.8] max-w-4xl mx-auto">
          Generate professional, data-driven reports in seconds. Easily export
          or share them with your team — no manual formatting required.
        </p>
      </div>

      <div className="flex justify-center items-center relative w-[70%] mx-auto">
        <Image
          src="/landing-page/report-img.svg"
          alt="Generate Report"
          width={1150}
          height={500}
          className="mt-26 shadow-common rounded-[var(--radius-lg)]"
        />
        <Image
          src="/landing-page/report-sparklings.svg"
          alt="Generate Report"
          width={100}
          height={200}
          className="absolute top-0 right-0"
        />
      </div>
      <div className="w-full flex justify-center items-center">
        <Image
          src="/landing-page/Sharing.svg"
          alt="Share Report"
          width={1000}
          height={200}
          className=""
        />
      </div>
      <div className="absolute -z-1 bottom-96 right-0 ">
        <Image
          src="/landing-page/dashedarrow-up.svg"
          alt="Dashed Arrow Up"
          width={100}
          height={100}
          className=""
        />
      </div>
      <div className="absolute -z-1 -bottom-44 right-0 lg:-right-20 xl:-right-40 2xl:-right-80 w-[400px] h-[400px] bg-[#63FF92] blur-[246px] rounded-full"></div>
    </section>
  );
};

export default GenerateSection;
