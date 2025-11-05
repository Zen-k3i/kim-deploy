"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import Link from "next/link";

const LandingHero = () => {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const interBubble = document.querySelector<HTMLDivElement>(".interactive");
    if (!interBubble) return;

    let curX = 0;
    let curY = 0;
    let tgX = 0;
    let tgY = 0;

    function move() {
      curX += (tgX - curX) / 20;
      curY += (tgY - curY) / 20;
      if (interBubble) {
        interBubble.style.transform = `translate(${Math.round(
          curX
        )}px, ${Math.round(curY)}px)`;
      }
      requestAnimationFrame(() => {
        move();
      });
    }

    const handleMouseMove = (event: MouseEvent) => {
      tgX = event.clientX;
      tgY = event.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    move();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div id="home" className="scroll-mt-12 ">
      <div className="text-container bg-white/80 flex flex-col">
        {/* Navigation Bar */}
        <nav className="flex items-center justify-between px-4 sm:px-6 md:px-8 py-4 md:py-8 w-full">
          {/* Logo */}

          <div>
            <div className="flex items-center gap-2 sm:gap-3">
              <Image
                src="/SQLyst-logo.png"
                alt="SQLyst"
                width={110}
                height={110}
              />
            </div>
          </div>

          {/* Menu Items - Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="#home"
              className="px-6 py-2  bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
            >
              Home
            </Link>
            <Link
              href="#chat"
              className="relative px-6 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors cursor-pointer group inline-block"
            >
              <span className="relative z-10 inline-block">Chat</span>
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left mx-6"></span>
            </Link>
            <Link
              href="#report"
              className="relative px-6 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors cursor-pointer group inline-block"
            >
              <span className="relative z-10 inline-block">Report</span>
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left mx-6"></span>
            </Link>
            <Link
              href="#forecast"
              className="relative px-6 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors cursor-pointer group inline-block"
            >
              <span className="relative z-10 inline-block">Forecast</span>
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left mx-6"></span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-gray-900"
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          {/* Login Button - Desktop */}
          <button
            onClick={() => router.push("/login")}
            className="hidden lg:block px-8 py-2 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 transition-colors shadow-lg cursor-pointer"
          >
            Login
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden px-4 pb-4 space-y-2 animate-in slide-in-from-top">
            <Link
              href="#home"
              className="w-full px-6 py-2 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 transition-colors cursor-pointer text-left"
            >
              Home
            </Link>
            <Link
              href="#chat"
              className="relative w-full px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-full font-medium transition-colors cursor-pointer text-left group inline-block"
            >
              <span className="relative z-10 inline-block">Chat</span>
              <span className="absolute bottom-2 left-6 right-6 h-[2px] bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
            </Link>
            <Link
              href="#report"
              className="relative w-full px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-full font-medium transition-colors cursor-pointer text-left group inline-block"
            >
              <span className="relative z-10 inline-block">Report</span>
              <span className="absolute bottom-2 left-6 right-6 h-[2px] bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
            </Link>
            <Link
              href="#forecast"
              className="relative w-full px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-full font-medium transition-colors cursor-pointer text-left group inline-block"
            >
              <span className="relative z-10 inline-block">Forecast</span>
              <span className="absolute bottom-2 left-6 right-6 h-[2px] bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
            </Link>
            <Button
              onClick={() => router.push("/login")}
              className="w-full px-6 py-2 cursor-pointer"
            >
              Login
            </Button>
          </div>
        )}

        {/* Hero section */}
        <div className="w-full sm:w-[90%] lg:w-[80%] xl:w-[70%] grid grid-cols-1 lg:grid-cols-12 mx-auto min-h-screen pt-8 lg:py-0 px-4 sm:px-6 lg:px-0">
          {/* Left content */}
          <div className="col-span-1 lg:col-span-4 flex flex-col lg:pt-[50%] gap-6 lg:gap-8 text-center lg:text-left">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Your{" "}
              <span className="bg-gradient-to-r from-[#7688FF] via-[#DAA2FF] to-[#DAA2FF] -[#FFB7B7] bg-clip-text text-transparent">
                AI-powered
              </span>{" "}
              data intelligence platform for effortless analytics
            </h1>

            <p className="text-base sm:text-lg lg:text-2xl text-gray-600 leading-relaxed lg:leading-[38px]">
              Build reports, visualize trends, and forecast your future — all in
              one all in one intelligent workspace
            </p>
          </div>

          {/* Right content */}
          <div className="hidden lg:block lg:col-span-8 lg:mt-0">
            <div className="lg:mt-16 w-full">
              <div className="flex justify-end">
                <Image
                  src="/landing-page/chat-user.svg"
                  alt="user chat"
                  width={500}
                  height={500}
                  className="w-full max-w-[500px] h-auto"
                />
              </div>
              <div className="flex gap-5 items-start mt-5">
                <div className="w-10 h-10 rounded-full grid place-items-center text-center text-xl font-bold bg-gradient-to-r from-[#7688FF] via-[#DAA2FF] to-[#FFB7B7] flex-shrink-0">
                  AI
                </div>
                <Image
                  src="/landing-page/ai-response.svg"
                  alt="ai-res"
                  width={400}
                  height={400}
                  className="w-full max-w-[400px] h-auto"
                />
              </div>
              <div className="relative">
                <Image
                  className="absolute -top-80 right-5"
                  src="/landing-page/demographic.svg"
                  alt="demographic chart"
                  width={400}
                  height={400}
                  style={{ maxWidth: "80%", height: "auto" }}
                />
                <Image
                  className="absolute -top-5 right-40"
                  src="/landing-page/sales-forecast.svg"
                  alt="sales forecast chart"
                  width={500}
                  height={500}
                  style={{ maxWidth: "85%", height: "auto" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="gradient-bg">
        <svg xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="goo">
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="10"
                result="blur"
              />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                result="goo"
              />
              <feBlend in="SourceGraphic" in2="goo" />
            </filter>
          </defs>
        </svg>
        <div className="gradients-container backdrop-blur-2xl bg-white">
          <div className="g1"></div>
          <div className="g2"></div>
          <div className="g3"></div>
          <div className="g4"></div>
          <div className="g5"></div>
          <div className="interactive"></div>
        </div>
      </div>
    </div>
  );
};

export default LandingHero;
