import React from "react";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import MagicButton from "./ui/MagicButton";
import { Boxes } from "./ui/background-boxes";
import { FaAngleDoubleDown } from "react-icons/fa";
import { Spotlight } from "@/components/ui/spotlight-new"

const Hero = () => {
  return (
    <div className="pb-20 pt-28">
      {/* Spotlight background effect */}
      <div>
        <Spotlight />
      </div>

      {/* Background Boxes */}
      <div className="h-screen absolute w-full overflow-hidden dark:bg-black-100 bg-white flex items-center justify-center rounded-lg top-0 left-0">
        <div className="absolute inset-0 w-full h-screen dark:bg-black-100 bg-white z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none flex items-center justify-center" />

        <Boxes />
      </div>

      {/* Heading wrapper */}
      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <h2 className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
          Transforming Ideas into Automated Excellence
          </h2>

          {/* Add Text Generate Effect component */}
          <TextGenerateEffect
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
            words="Crafting Intelligent and Scalable Automation Solutions"
          />

          <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
            Hi, I&apos;m Moris, a Senior Process Automation Engineer based in Kenya.
          </p>

          <a href="#about">
            <MagicButton
              title="Dive In"
              icon={<FaAngleDoubleDown />}
              position="right"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
