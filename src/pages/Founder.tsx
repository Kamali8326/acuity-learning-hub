import Seo from "../components/layout/Seo";
import FounderHero from "../components/founder/FounderHero";
import AboutFounder from "../components/founder/AboutFounder";
import FoundersVision from "../components/founder/FoundersVision";
import Achievements from "../components/founder/Achievements";
import InspirationalQuote from "../components/founder/InspirationalQuote";
import SocialContact from "../components/founder/SocialContact";
import { FOUNDER } from "../data/content";

export default function Founder() {
  return (
    <>
      <Seo
        title={`${FOUNDER.name} | Founder, Acuity Learning Hub`}
        description={FOUNDER.about}
      />
      <FounderHero />
      <AboutFounder />
      <FoundersVision />
      <Achievements />
      <InspirationalQuote />
      <SocialContact />
    </>
  );
}
