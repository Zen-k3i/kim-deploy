import {
  LandingHero,
  ChatSection,
  ReportSection,
  GenerateSection,
  FooterSection,
} from "@/components/landing-page";
import ForecastSection from "@/components/landing-page/ForecastSection";

const LandingPage = () => {
  return (
    <main className="scroll-smooth space-y-24 md:space-y-16 lg:space-y-18 bg-white overflow-x-hidden">
      <LandingHero />
      <ChatSection />
      <ReportSection />
      <GenerateSection />
      <ForecastSection />
      <FooterSection />
    </main>
  );
};

export default LandingPage;
