import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Certifications from "@/components/Certifications";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="relative overflow-clip bg-background">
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
