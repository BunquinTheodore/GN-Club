import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { Projects } from "@/components/Projects";
import { CaseStudy } from "@/components/CaseStudy";
import { WhyUs } from "@/components/WhyUs";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Team } from "@/components/Team";
import { Faq } from "@/components/Faq";
import { Updates } from "@/components/Updates";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Clients />
        <Projects />
        <CaseStudy />
        <WhyUs />
        <Services />
        <About />
        <Testimonials />
        <Team />
        <Faq />
        <Updates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
