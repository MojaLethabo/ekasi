import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { MissionVision } from "@/components/MissionVision";
import { Values } from "@/components/Values";
import { WhyUs } from "@/components/WhyUs";
import { Team } from "@/components/Team";
import { Partners } from "@/components/Partners";
import { Contact } from "@/components/Contact";
import { Closing } from "@/components/Closing";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Services />
        <MissionVision />
        <Values />
        <WhyUs />
        <Team />
        <Partners />
        <Contact />
      </main>
      <Closing />
      <BackToTop />
    </>
  );
}
