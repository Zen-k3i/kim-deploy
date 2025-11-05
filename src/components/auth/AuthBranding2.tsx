import Image from "next/image";

export const AuthBranding2 = () => {
  return (
    <div className="rounded-[var(--radius-lg)] hidden m-5 lg:flex lg:w-1/2 bg-gradient-to-br from-purple-500 via-blue-500 to-blue-600 p-6 flex-col justify-between relative overflow-hidden max-h-screen">
      {/* Decorative elements */}
      <div className="absolute top-0 right-8">
        <Image
          src="/auth-page/ornament-strip.svg"
          alt="ornament"
          width={50}
          height={120}
          className=" max-w-[100px] max-h-[100px]"
        />
      </div>

      <div className="absolute top-8 right-28">
        <Image
          src="/auth-page/ornament-lock.svg"
          alt="ornament lock"
          width={50}
          height={100}
          className=" max-w-[50px] max-h-[50px]"
        />
      </div>

      {/* <div className="absolute top-20 right-20 w-32 h-32 border-4 border-white/20 rounded-lg rotate-12"></div> */}
      <div className="absolute top-40 right-12 w-16 h-16 bg-white/10 rounded-lg"></div>
      <div className="absolute bottom-32 left-20 w-24 h-24 bg-white/10 backdrop-blur-sm"></div>
      <div className="absolute top-1/2 -left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>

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

      {/* Dashboard Preview */}
      <div className="relative z-10 flex items-center justify-center">
        <div className="absolute top-0 left-12">
          <Image
            src="/auth-page/ornament-square.svg"
            alt="ornament square"
            width={75}
            height={75}
            className=" max-w-[75px] max-h-[75px]"
          />
        </div>
        {/* Chart */}

        <div className="relative z-5 flex justify-center items-center mt-16">
          <Image
            src="/auth-page/bar-chart-img.png"
            alt="bar chart preview"
            width={700}
            height={700}
            className="w-full h-auto max-w-[500px] max-h-[500px]"
          />
        </div>
        <div className="absolute -top-10 right-8 z-10">
          <Image
            src="/auth-page/pie-chart-img.png"
            alt="pie chart preview"
            width={100}
            height={100}
            className="w-full h-auto max-w-[250px] max-h-[250px]"
          />
        </div>
      </div>

      {/* Tagline */}
      <div className="relative z-10 space-y-4 text-center mb-8">
        <h2 className="text-4xl font-bold text-white leading-tight">
          Transform Data into Insight
        </h2>
        <p className="text-white/90 text-base leading-relaxed">
          SQLyst turns your natural language questions into SQL queries, making
          data analysis faster, smarter, and more accessible for everyone.
        </p>

        {/* Decorative arrows */}
        <div className="absolute -bottom-6 right-0 pt-4 opacity-50">
          <div className="text-white text-6xl font-thin">&lt;&lt;&lt;</div>
        </div>
      </div>
    </div>
  );
};
