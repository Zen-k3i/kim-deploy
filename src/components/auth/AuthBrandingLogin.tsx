import Image from "next/image";

export const AuthBrandingLogin = () => {
  return (
    <div className="rounded-[var(--radius-lg)] hidden m-5 lg:flex lg:w-1/2 bg-gradient-to-br from-purple-500 via-blue-500 to-blue-600 p-6 flex-col justify-between relative overflow-hidden max-h-screen">
      <div className="absolute bottom-32 left-20 w-24 h-24 bg-white/10 backdrop-blur-sm"></div>
      <div className="absolute top-0 right-8">
        <Image
          src="/auth-page/ornament-strip.svg"
          alt="ornament"
          width={50}
          height={120}
          className=" max-w-[100px] max-h-[100px]"
        />
      </div>
      {/* Logo */}
      <div className="relative z-10">
        <Image
          src="/white-logo.png"
          alt="logo"
          width={150}
          height={150}
          className=" max-w-[150px] max-h-[150px]"
        />
      </div>

      <div className="relative ">
        <div className="absolute top-0 left-12">
          <Image
            src="/auth-page/ornament-square.svg"
            alt="ornament square"
            width={75}
            height={75}
            className=" max-w-[75px] max-h-[75px]"
          />
        </div>

        <div className="relative z-5 flex justify-center items-center mt-8">
          <Image
            src="/auth-page/dashboard-img.png"
            alt="dashboard preview"
            width={700}
            height={700}
            className="w-full h-auto max-w-[500px] max-h-[500px]"
          />
        </div>
        <div className="absolute -top-10 right-0 z-0">
          <Image
            src="/auth-page/chat-bot-img.png"
            alt="chat bot preview"
            width={500}
            height={500}
            className="w-full h-auto max-w-[250px] max-h-[250px]"
          />
        </div>
      </div>
      {/* Tagline */}
      <div className="relative z-10 space-y-4">
        <h1 className="text-4xl font-bold text-white leading-tight text-center">
          Simplify data. Amplify insight
        </h1>
        <p className="text-white/90 text-base leading-relaxed text-center">
          SQLyst helps you turn complex data into clear answers using natural
          language — making analysis faster, smarter, and effortless.
        </p>

        {/* Decorative arrows */}
        <div className="absolute -bottom-6 right-0 pt-4 opacity-50">
          <div className="text-white text-6xl font-thin">&lt;&lt;&lt;</div>
        </div>
      </div>
    </div>
  );
};
