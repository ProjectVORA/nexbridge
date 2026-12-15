import Seo from "../components/ui/Seo";
import Hero from "../components/home/Hero";
import Intro from "../components/home/Intro";
import Statement from "../components/home/Statement";
import Categories from "../components/home/Categories";
import SoftwareShowcase from "../components/home/SoftwareShowcase";
import ItShowcase from "../components/home/ItShowcase";
import ServicesSection from "../components/home/ServicesSection";
import IndustriesSection from "../components/home/IndustriesSection";
import WhySection from "../components/home/WhySection";
import ProcessSection from "../components/sections/ProcessSection";
import ContactCta from "../components/sections/ContactCta";

export default function Home() {
  return (
    <>
      <Seo
        description="Business management software, IT hardware, infrastructure, CCTV and technical support from one technology partner. Request a demo or a quote."
      />
      <Hero />
      <Statement />
      <Intro />
      <Categories />
      <SoftwareShowcase />
      <ItShowcase />
      <ServicesSection />
      <IndustriesSection />
      <WhySection />
      <ProcessSection />
      <ContactCta />
    </>
  );
}
