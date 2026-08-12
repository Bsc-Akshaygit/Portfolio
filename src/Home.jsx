import React from "react";
import {
  FaLinkedinIn,
  FaGithub,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";
import { RESUME_FILE_NAME, RESUME_PATH } from "./constants/resume";

const Home = () => {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="relative min-h-screen bg-[#060016] overflow-hidden pt-[4.5rem] sm:pt-[5rem] md:pt-28 pb-12 md:pb-0 scroll-mt-[4.5rem] sm:scroll-mt-[5rem] md:scroll-mt-28">
      {/* Glow Background */}
      <div className="absolute top-10 -right-20 sm:top-20 sm:right-10 md:right-20 w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] lg:w-[600px] lg:h-[600px] bg-pink-600/20 blur-[120px] sm:blur-[150px] lg:blur-[180px] rounded-full"></div>

      {/* Hero Section */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-10 lg:px-28 pt-6 sm:pt-10">
        <div className="grid lg:grid-cols-2 items-center gap-10 lg:gap-16">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <p className="text-pink-400 text-2xl sm:text-3xl md:text-4xl font-serif mb-3 sm:mb-4">
              Myself,
            </p>

            <h1 className="text-pink-500 font-bold font-serif leading-none text-[38px] sm:text-[50px] md:text-[70px] lg:text-[105px]">
              Akshay Jaysing
              <br />
              Gaikwad
            </h1>

            <p className="mt-4 text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              I am a{" "}
              <span className="text-pink-500 font-semibold">
                Software Developer 
              </span> {" "}
              Specialized in building modern, scalable, and beautifully smooth
              web applications with React.js. and also build Restful API's with Spring Boot.
            </p>

            {/* Social Icons */}
            <div className="flex gap-6 mt-6 text-gray-400 text-xl sm:text-2xl justify-center lg:justify-start">
              <a
                href="https://www.linkedin.com/in/akshay-gaikwad-537371318?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-500 transition inline-flex items-center justify-center min-h-[44px] min-w-[44px]"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://github.com/Bsc-Akshaygit/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-500 transition inline-flex items-center justify-center min-h-[44px] min-w-[44px]"
              >
                <FaGithub />
              </a>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 sm:gap-5 mt-6 justify-center lg:justify-start">
              <button
                type="button"
                onClick={scrollToAbout}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  scrollToAbout();
                }}
                className="w-full sm:w-auto min-h-[48px] bg-pink-600 hover:bg-pink-700 transition px-6 sm:px-8 py-3 sm:py-3.5 rounded-2xl text-white font-semibold flex items-center justify-center gap-3 shadow-lg shadow-pink-600/30 touch-manipulation"
              >
                About Me
                <FaArrowRight />
              </button>

              <a
                href={RESUME_PATH}
                download={RESUME_FILE_NAME}
                className="w-full sm:w-auto min-h-[48px] bg-[#151028] border border-white/10 hover:border-pink-500 transition px-6 sm:px-8 py-3 sm:py-3.5 rounded-2xl text-white font-semibold flex items-center justify-center gap-3 touch-manipulation"
              >
                Download CV
                <FaDownload />
              </a>
            </div>
          </div>

          {/* Right Image Card */}
          <div className="relative flex justify-center w-full mt-4 lg:mt-0 animate-slide-in-right">
            <div className="absolute w-[260px] h-[260px] sm:w-[350px] sm:h-[350px] lg:w-[450px] lg:h-[450px] bg-pink-600/20 blur-[80px] sm:blur-[100px] rounded-full animate-glow-pulse"></div>

            <div className="relative w-full max-w-[450px] bg-[#0d0820]/90 rounded-[24px] sm:rounded-[35px] p-4 sm:p-6 border border-white/5 shadow-2xl animate-float">
              <img
                src="engineer-developer-with-laptop-tablet-code-cross-platform-development-cross-platform-operating-systems-software-environments-concept-pinkish-coral-bluevector-isolated-illustration_335657-2524.avif"
                alt="Developer"
                className="transition-transform duration-500 ease-out hover:scale-110 w-full aspect-square max-h-[280px] sm:max-h-[350px] lg:max-h-[450px] object-cover rounded-2xl sm:rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
