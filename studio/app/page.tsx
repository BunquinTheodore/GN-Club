import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Tape } from "@/components/Tape";
import { Numbers } from "@/components/Numbers";
import { Work } from "@/components/Work";
import { Services } from "@/components/Services";
import { Why } from "@/components/Why";
import { Brands, Crew } from "@/components/Crew";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Tape />
        <Numbers />
        <Work />
        <Services />
        <Why />
        <Brands />
        <Crew />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
