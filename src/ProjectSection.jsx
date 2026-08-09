import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const GITHUB_PROFILE_URL = "https://github.com/Bsc-Akshaygit/";

const projects = [
  {
    title: "AI Interview Platform (ACEMOCK)",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900",
    description:
      "Developed a full-stack AI Interview Platform using React.js, Spring Boot, and MySQL. Implemented JWT-based authentication and RESTful APIs for secure user management.Built an interactive AI-powered chat interface for interview preparation.",
    tags: ["Spring Boot", "HTML", "MYSQL", "Tailwend CSS"],
  },
  {
    title: "Employee Management System",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900",
    description:
      "Developed a desktop-based Employee Management System using Java Swing and JDBC. Implemented CRUD operations for employee record management.Integrated MySQL database for persistent data storage.",
    tags: [
      "Core Java",
      "MySQL",
      "",
      "REACTSTRAP",
    ],
  },
  {
    title: "Premium Portfolio Website",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
    description:
      "A next-level, fully animated React portfolio with smooth scrolling, customized sidebar, and 3D isometric illustrations.",
    tags: [
      "REACTJS",
      "FRAMER MOTION",
      "HTML5",
      "CSS3",
      "TAILWIND CSS",
      "AOS",
    ],
  },
];

export default function ProjectSection() {
  return (
    <section id="projects" className="bg-[#070511] py-16 md:py-24 scroll-mt-[4.5rem] sm:scroll-mt-[5rem] md:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

        {/* Header */}

        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6 mb-10 md:mb-14">

          <div className="text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              My{" "}
              <span className="text-pink-500">
                Creations
              </span>
            </h2>

            <p className="text-gray-400 mt-4 sm:mt-5 max-w-xl text-base sm:text-lg mx-auto lg:mx-0">
              A showcase of my recent backend and frontend
              development projects where technology meets
              creativity.
            </p>
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto self-center lg:self-auto border border-pink-500 text-pink-500 rounded-xl px-6 py-3 hover:bg-pink-500 hover:text-white duration-300 flex items-center justify-center gap-2 min-h-[48px] touch-manipulation"
          >
            GitHub Profile
          </a>
        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#12101d] rounded-[28px] overflow-hidden border border-white/10 hover:border-pink-500 duration-300 group"
            >

              {/* Image */}

              <div className="relative overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-48 sm:h-56 md:h-60 w-full object-cover group-hover:scale-105 duration-500"
                />

                {/* Floating buttons */}

                <div className="absolute right-5 top-5 flex gap-3">

                  <a
                    href={GITHUB_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-[#2b2942] backdrop-blur-xl flex items-center justify-center text-white hover:bg-pink-500 duration-300 min-w-[44px] min-h-[44px]"
                  >
                    <FaGithub size={18} />
                  </a>

                </div>

              </div>

              {/* Content */}

              <div className="p-5 sm:p-7">

                <div className="flex flex-wrap gap-2 mb-5">

                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[11px] border border-white/10 bg-[#1b1827] text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}

                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4 font-serif">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8">
                  {project.description}
                </p>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
