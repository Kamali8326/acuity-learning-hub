import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Seo from "../components/layout/Seo";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import MissionVision from "../components/home/MissionVision";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ProgrammeOverview from "../components/home/ProgrammeOverview";
import Workshops from "../components/home/Workshops";
import HandsOnSession from "../components/home/HandsOnSession";
import Stats from "../components/home/Stats";
import Testimonials from "../components/home/Testimonials";
import FAQ from "../components/home/FAQ";
import Contact from "../components/home/Contact";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <>
      <Seo
        title="Acuity Learning Hub | AI-Powered Learning for Schools, India"
        description="Acuity Learning Hub is an MSME-recognized EdTech startup delivering AI-powered, personalized learning workshops for students in classes 6–12 across India."
      />
      <Hero />
      <About />
      <MissionVision />
      <WhyChooseUs />
      <ProgrammeOverview />
      <Workshops />
      <HandsOnSession />
      <Stats />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
