import {
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#070511] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 text-center md:text-left">

          {/* Left */}

          <div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-pink-500">
              Akshay's Portfolio
            </h2>

            <p className="text-gray-500 mt-2 text-sm">
              BSc Computer Science Student | Aspiring Full Stack Developer
            </p>
          </div>

          {/* Center */}

          <div className="flex items-center gap-6">

            <a
              href="https://www.linkedin.com/in/akshay-gaikwad-537371318?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-pink-500 transition duration-300 inline-flex items-center justify-center min-h-[44px] min-w-[44px]"
            >
              <FaLinkedinIn size={20} />
            </a>

            <a
              href="https://github.com/Bsc-Akshaygit/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-pink-500 transition duration-300 inline-flex items-center justify-center min-h-[44px] min-w-[44px]"
            >
              <FaGithub size={20} />
            </a>

          </div>

          {/* Right */}

          <p className="text-gray-500 text-sm text-center md:text-right">
            © 2026 Akshay Gaikwad. All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}