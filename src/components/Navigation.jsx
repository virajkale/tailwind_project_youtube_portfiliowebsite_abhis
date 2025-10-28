import React, { useState } from "react";
import { FaBars, FaCross } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

const Navigation = () => {
  const [showMenu, setShowmenu] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-gray-900 backdrop-blur-sm py-3 px-8 shadow-lg ">
      <div className="flex container mx-auto justify-between items-center">
        <div>
          <a href="#" className="text-3xl text-white font-bold">
            Viraj <span className="text-purple">Kale</span>
          </a>
        </div>

        <div className="hidden md:flex space-x-10">
          <a
            href="#home"
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>Home</span>
            <span className=" absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#about"
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>About</span>
            <span className=" absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#skill"
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>Skill</span>
            <span className=" absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#project"
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>Project</span>
            <span className=" absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#experience"
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>Experience</span>
            <span className=" absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#contact"
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>Contact</span>
            <span className=" absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>
        {/* modile menu */}
        <div className="md:hidden">
          {showMenu ? (
            <FaXmark
              className="text-2xl cursor-pointer"
              onClick={() => setShowmenu(!showMenu)}
            />
          ) : (
            <FaBars
              className="text-2xl cursor-pointer"
              onClick={() => setShowmenu(!showMenu)}
            />
          )}
        </div>
      </div>

        {showMenu  && ( <div className="md:hidden mt-4 bg-dark-300 h-screen-lg p-4 flex flex-col space-y-4 text-center justify-center">
            <a
            href="#home"
             onClick={() => setShowmenu(!showMenu)}
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>Home</span>
           </a>

          <a
            href="#about"
             onClick={() => setShowmenu(!showMenu)}
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>About</span>
           </a>

          <a
            href="#skill"
             onClick={() => setShowmenu(!showMenu)}
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>Skill</span>
           </a>

          <a
            href="#project"
             onClick={() => setShowmenu(!showMenu)}
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>Project</span>
          </a>

          <a
            href="#experience"
             onClick={() => setShowmenu(!showMenu)}
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>Experience</span>
           </a>

          <a
            href="#contact"
             onClick={() => setShowmenu(!showMenu)}
            className="relative text-white/90 transition duration-300 hover:text-purple group"
          >
            <span>Contact</span>
           </a>
        </div>) }
    </nav>
  );
};

export default Navigation;
