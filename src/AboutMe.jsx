import {
  GraduationCap,
  User,
  Calendar,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { RESUME_FILE_NAME, RESUME_PATH } from "./constants/resume";

export default function AboutMe() {
  return (
    <section id="about" className="min-h-screen bg-[#070312] text-white flex items-center justify-center px-4 sm:px-6 py-16 md:py-20 lg:py-4 overflow-hidden scroll-mt-[4.5rem] sm:scroll-mt-[5rem] md:scroll-mt-28">
      <div className="w-full max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif">About Me</h2>

          <div className="flex justify-center mt-3">
            <div className="w-14 h-1 bg-pink-500 rounded-full" />
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* LEFT SIDE */}
          <div className="space-y-4 sm:space-y-5">
            {/* Education */}
            <div className="bg-[#151122] border border-[#302b45] rounded-2xl p-4 sm:p-6 relative overflow-hidden">
              <div className="flex items-center gap-2 mb-5">
                <GraduationCap
                  size={18}
                  className="text-pink-500"
                />
                <h3 className="text-pink-500 font-semibold text-xl">
                  Education
                </h3>
              </div>

              <h4 className="font-bold text-lg mb-2">
                Bachelor of Computer Science [BSC-ECS]
              </h4>

              <p className="text-gray-400 text-sm italic">
                Punyashlok Ahilyadevi Holkar University,
                Solapur
              </p>

              <p className="text-gray-500 text-sm mt-2">
                Greenfinger College of Computer Science and
                Technology, Akluj
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6">
                <div className="bg-[#211a34] rounded-xl p-4 border border-[#3a3255">
                  <p className="text-xs text-gray-500 uppercase">
                    Grade
                  </p>
                  <p className="font-bold mt-1">
                    A (8.25 CGPA)
                  </p>
                </div>

                <div className="bg-[#211a34] rounded-xl p-4 border border-[#3a3255">
                  <p className="text-xs text-gray-500 uppercase">
                    Year
                  </p>
                  <p className="font-bold mt-1">
                    2022 - 2025
                  </p>
                </div>
              </div>

              <GraduationCap
                size={80}
                className="hidden sm:block absolute right-4 sm:right-6 top-8 text-[#3b3454] opacity-50"
              />
            </div>

            {/* Skills */}
            <div className="bg-[#151122] border border-[#302b45] rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-5">
                <span className="text-pink-500 text-lg">&lt;/&gt;</span>
                <h3 className="text-pink-500 font-semibold text-xl">
                  Skills
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  "HTML5",
                  "CSS3",
                  "Bootstrap",
                  "Tailwend CSS",
                  "JAVASCRIPT",
                  "ReactJS",
                  "Redux Toolkit",
                  "JAVA",
                  "Spring Boot",
                  "REST API",
                  "Hibernate/JPA",
                  "MySQL",
                  "Git/GitHub",
                  "Docker",
                  "Postman"
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-[#24192f] border border-pink-500/30 text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
              Hello, I Am
            </h3>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-pink-500 leading-tight">
              Akshay Jaysing Gaikwad
            </h1>

            <p className="mt-4 sm:mt-5 text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              I am a passionate{" "}
              <span className="text-pink-500 font-semibold">
                Software Developer
              </span>{" "}
              {" "}
              with a strong foundation in computer science and a
              passion for mastering cutting-edge digital
              experiences. I specialize in building high-performance
              web applications that provide a seamless and premium
              user experience across all devices.
            </p>

            {/* Info */}
            <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
              {[
                {
                  icon: User,
                  label: "NAME",
                  value: "Akshay Jaysing Gaikwad",
                },
                {
                  icon: Calendar,
                  label: "AGE",
                  value: "23",
                },
                {
                  icon: MapPin,
                  label: "ADDRESS",
                  value: "Indapur, Pune, Maharashtra",
                },
                {
                  icon: Phone,
                  label: "PHONE",
                  value: "+91-8446696160",
                },
                {
                  icon: Mail,
                  label: "EMAIL",
                  value: "akshayakshay2737@gmail.com",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start sm:items-center gap-3 sm:gap-4 text-left"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-[#24192f] flex items-center justify-center text-pink-500">
                    <item.icon size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[11px] uppercase text-gray-500">
                      {item.label}
                    </p>

                    <p className="font-medium break-words text-sm sm:text-base">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Button */}
            <a
              href={RESUME_PATH}
              download={RESUME_FILE_NAME}
              className="inline-flex mt-6 sm:mt-8 w-full sm:w-auto items-center justify-center min-h-[48px] px-6 sm:px-8 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-pink-600 hover:scale-105 transition-transform duration-300 font-semibold touch-manipulation"
            >
              Download My CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
