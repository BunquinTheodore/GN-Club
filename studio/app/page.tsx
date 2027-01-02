import { Motion } from "@/components/Motion";
import { Statement } from "@/components/Statement";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Tape } from "@/components/Tape";
import { Work } from "@/components/Work";
import { Scribble } from "@/components/Scribble";
import { SeenWith } from "@/components/SeenWith";
import { Services } from "@/components/Services";
import { LogoStrip, Why } from "@/components/Why";
import { Crew } from "@/components/Crew";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="btn skip">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Tape />
        <Statement />
        <Work />
        <Scribble />
        <SeenWith />
        <Services />
        <Why />
        <LogoStrip />
        <Crew />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
