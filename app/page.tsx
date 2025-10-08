import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Benefits from "../components/Benefits";
import Demo from "../components/Demo";
import SocialProof from "../components/SocialProof";
import FinalCta from "../components/FinalCta";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <HowItWorks />
      <Benefits />
      <Demo />
      <SocialProof />
      <FinalCta />
    </div>
  );
}
