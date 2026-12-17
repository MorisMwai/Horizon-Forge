import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Certifications from "@/components/Certifications";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Robot } from "@/components/Robot";
import { ScrollTrace } from "@/components/ScrollTrace";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="sheet-grid relative overflow-clip bg-background">
        <ScrollTrace />
        <Robot placement="peek" />
        <div className="mx-auto max-w-content px-gutter">
          <Hero />
          <About />
          <Work />
          <Experience />
          <Certifications />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
