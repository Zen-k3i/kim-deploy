import Image from "next/image";

const ChatSection = () => {
  return (
    <section id="chat" className="scroll-mt-12">
      <div className="w-[70%] mx-auto">
        {/* Header Text */}
        <div className="text-center mb-16 md:mb-24 space-y-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-black leading-normal max-w-lg mx-auto">
            Everything you need to make data-driven decisions
          </h2>
          <p className="text-base sm:text-lg md:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
            Powerful features designed for modern businesses that need real-time
            insights and predictive intelligence.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12  gap-8 items-center">
          {/* Left - Chat Section Image */}
          <div className="col-span-7 flex justify-center lg:justify-start">
            <div className="relative max-w-[1000px]">
              <Image
                src="/landing-page/chat-section.svg"
                alt="Chat interface with data visualization"
                width={1000}
                height={1000}
                className="w-full h-auto rounded-2xl"
                priority
              />
            </div>
          </div>

          {/* Right - Talk to Your Data Text */}
          <div className="col-span-5 flex items-center justify-center lg:justify-start ml-16">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold">
                <span className="bg-gradient-to-r from-[#7688FF] via-[#DAA2FF] to-[#FFB7B7] bg-clip-text text-transparent">
                  Talk to
                </span>
              </h3>
              <h3 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-black leading-tight">
                Your Data
              </h3>

              <p className="text-base sm:text-lg md:text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed py-2">
                Chat with our AI model in natural language. Get instant charts,
                metrics, and insights in English or Korean.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatSection;
