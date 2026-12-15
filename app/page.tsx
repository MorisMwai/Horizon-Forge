import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Certifications from "@/components/Certifications";
import Experience from "@/components/Experience";
import Approach from "@/components/Approach";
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
        </div>

        {/* Older sections, replaced one by one in the next pull requests. */}
        <div className="mx-auto flex flex-col items-center justify-center px-5 sm:px-10">
          <div className="w-full max-w-7xl">
            <Approach />
            <Footer />
          </div>
        </div>
      </main>
    </>
  );
}
