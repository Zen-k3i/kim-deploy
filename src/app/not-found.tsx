import Link from "next/link";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-white relative overflow-hidden">
      {/* Wavy background shapes - hidden on mobile */}
      <div className="hidden sm:block absolute bottom-40 left-0 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] lg:w-[700px] lg:h-[700px] opacity-20 overflow-hidden -translate-x-20 sm:-translate-x-40 translate-y-40">
        <Image
          src="/404/Vector.svg"
          alt=""
          width={780}
          height={761}
          className="w-full h-full object-contain scale-110 sm:scale-125 lg:scale-150"
        />
      </div>
      <div className="hidden sm:block absolute top-40 right-[-100px] w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] lg:w-[700px] lg:h-[700px] opacity-20 overflow-hidden -translate-y-40">
        <Image
          src="/404/Vector-top.svg"
          alt=""
          width={780}
          height={761}
          className="w-full h-full object-contain scale-110 sm:scale-125 lg:scale-150 rotate-360"
        />
      </div>

      {/* Main layout */}
      <div className="container mx-auto px-4 sm:px-6 md:px-8 pt-4 flex items-center justify-center min-h-screen">
        <div className="grid lg:grid-cols-[45%_55%] gap-8 md:gap-12 lg:gap-16 w-full items-center py-8 sm:py-12 md:py-16">
          {/* Left side - 404 Content */}
          <div className="relative z-10 flex pb-8 sm:pb-16 lg:pb-36 flex-col items-start justify-center text-center sm:text-left">
            {/* Decorative gear icon - left - hidden on mobile */}
            <div className="hidden md:block absolute left-[-80px] lg:left-[-100px] top-1/2 -translate-y-1/2 animate-spin-slow">
              <Settings
                className="size-16 lg:size-24 text-gray-300 rotate-[-15deg]"
                strokeWidth={1.5}
              />
            </div>

            {/* "Oops!" text */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl mb-2 transform -rotate-2 tracking-tight leading-none handwritten text-gray-400">
              Oops!
            </h1>

            {/* Large 404 with overlapping gear */}
            <div className="relative w-full">
              {/* Gear overlapping the 4 - hidden on mobile */}
              <div className="hidden md:block absolute left-[-60px] lg:left-[-80px] top-1/2 -translate-y-1/2 animate-spin-slow z-10"></div>
              <h2 className="text-[80px] sm:text-[100px] md:text-[120px] lg:text-[160px] font-bold text-black mb-4 sm:mb-6 lg:mb-8 tracking-tight leading-none relative">
                404!
              </h2>
            </div>

            {/* Message text */}
            <p className="text-base sm:text-lg text-gray-700 max-w-md mb-6 sm:mb-8 lg:mb-10 leading-relaxed text-left w-full">
              Sorry about that! Please visit our homepage to get where you need
              to go.
            </p>

            {/* Go to Homepage button */}
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto bg-pink-500 hover:bg-pink-600 border border-gray-200 text-gray-700 font-medium px-6 sm:px-8 py-5 sm:py-6 rounded-full shadow-sm transition-all hover:shadow-md">
                Go to Homepage
              </Button>
            </Link>

            {/* Decorative gear icon - bottom right - hidden on mobile */}
            <div className="hidden md:block absolute right-[-20px] lg:right-[-30px] bottom-8 animate-spin-slow-reverse">
              <Settings
                className="size-20 lg:size-28 text-gray-300 rotate-[15deg]"
                strokeWidth={1.5}
              />
            </div>
          </div>

          {/* Right side - Dashboard Preview */}
          <div className="relative z-10 mt-8 lg:mt-0">
            {/* "ERROR" text */}
            <p className="text-3xl sm:text-4xl md:text-5xl transform rotate-1 tracking-tight handwritten text-danger mb-4 sm:mb-6 lg:mb-8">
              ERROR
            </p>
            {/* Chat preview behind - larger, rotated, and faded - PEEKING OUT - hidden on mobile/tablet */}
            <div className="hidden lg:block absolute -top-25 -right-14 w-[480px] h-[200px] rounded-2xl shadow-common overflow-hidden bg-white z-0">
              <Image
                src="/404/Chat.svg"
                alt="Chat Bot Interface"
                width={580}
                height={700}
                className="object-contain w-full h-full"
                priority
              />
            </div>
            {/* Dashboard on top */}
            <div className="relative rounded-2xl shadow-common overflow-hidden bg-white z-10 mt-8 sm:mt-0">
              <Image
                src="/404/Dashboard.svg"
                alt="Dashboard Interface"
                width={1000}
                height={900}
                className="object-contain w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
