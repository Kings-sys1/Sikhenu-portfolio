"use client";
import { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import Link from "next/link";

export function Navbar() {
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  /**
   * Prevents body scroll when mobile menu is open
   */
  useEffect(() => {
    if (openMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [openMobileMenu]);

  /**
   * Smooth scroll to section by ID with offset for fixed navbar
   */
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  /**
   * Handles mobile menu link clicks - closes menu and scrolls to section
   */
  const handleMobileMenuClick = (id) => {
    setOpenMobileMenu(false);
    setTimeout(() => {
      scrollToSection(id);
    }, 100);
  };

  /**
   * Detects which section is currently active based on scroll position
   */
  useEffect(() => {
    const sections = ["about", "skills", "projects", "contact"];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      
      let currentSection = "";
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;
          
          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            currentSection = sections[i];
            break;
          }
        }
      }
      
      setActiveSection(currentSection);
    };
    
    handleScroll();
    
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /**
   * Checks if a nav item is active
   */
  const isActive = (sectionId) => {
    return activeSection === sectionId;
  };

  return (
    <nav className="flex items-center justify-between py-5 px-6 bg-[#0B1D2A]/99 backdrop-blur-sm shadow-lg fixed w-full z-50">
      {/* Logo */}
      <div>
        <Link href="/">
          <h3
          onClick={() => scrollToSection("home")}
          className="font-bold text-orange-500 text-xl cursor-pointer hover:text-orange-400 transition-colors">
            Sikhenu
          </h3>
        </Link>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:block">
        <ul className="flex gap-6 text-gray-300/90 font-medium">
          <li
            onClick={() => scrollToSection("about")}
            className={`duration-200 cursor-pointer transition-colors ${
              isActive("about")
                ? "text-orange-500"
                : "hover:text-orange-500 text-gray-300/90"
            }`}
          >
            About
          </li>
          <li
            onClick={() => scrollToSection("skills")}
            className={`duration-200 cursor-pointer transition-colors ${
              isActive("skills")
                ? "text-orange-500"
                : "hover:text-orange-500 text-gray-300/90"
            }`}
          >
            Skills
          </li>
          <li
            onClick={() => scrollToSection("projects")}
            className={`duration-200 cursor-pointer transition-colors ${
              isActive("projects")
                ? "text-orange-500"
                : "hover:text-orange-500 text-gray-300/90"
            }`}
          >
            Projects
          </li>
          <li
            onClick={() => scrollToSection("contact")}
            className={`duration-200 cursor-pointer transition-colors ${
              isActive("contact")
                ? "text-orange-500"
                : "hover:text-orange-500 text-gray-300/90"
            }`}
          >
            Contact
          </li>
        </ul>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white text-2xl transition-transform z-50 relative"
        onClick={() => setOpenMobileMenu((prev) => !prev)}
      >
        {openMobileMenu ? <IoMdClose /> : <RxHamburgerMenu />}
      </button>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden fixed top-0 bg-white px-6 pt-6 pb-8 rounded-2xl z-40 mx-auto transition-all duration-300 ${
          openMobileMenu ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        style={{
          width: "calc(100% - 2rem)",
          left: "50%",
          transform: "translateX(-50%)",
          top: "110%",
          translate: "translateY(-50%)",
        }}
      >
        {/* Close Button */}
        <div className="flex justify-end">
          <IoMdClose
            className="bg-gray-200 w-8 h-8 p-1.5 rounded-full text-gray-600 cursor-pointer hover:bg-gray-300 transition-colors"
            onClick={() => setOpenMobileMenu(false)}
          />
        </div>

        {/* Mobile Navigation Links */}
        <ul className="flex flex-col gap-6 text-gray-700 font-medium text-center mt-4">
          <li
            onClick={() => handleMobileMenuClick("about")}
            className={`duration-200 cursor-pointer text-lg py-2 transition-colors ${
              isActive("about")
                ? "text-orange-500"
                : "hover:text-orange-500 text-gray-700"
            }`}
          >
            About
          </li>
          <li
            onClick={() => handleMobileMenuClick("skills")}
            className={`duration-200 cursor-pointer text-lg py-2 transition-colors ${
              isActive("skills")
                ? "text-orange-500"
                : "hover:text-orange-500 text-gray-700"
            }`}
          >
            Skills
          </li>
          <li
            onClick={() => handleMobileMenuClick("projects")}
            className={`duration-200 cursor-pointer text-lg py-2 transition-colors ${
              isActive("projects")
                ? "text-orange-500"
                : "hover:text-orange-500 text-gray-700"
            }`}
          >
            Projects
          </li>
          <li
            onClick={() => handleMobileMenuClick("contact")}
            className={`duration-200 cursor-pointer text-lg py-2 transition-colors ${
              isActive("contact")
                ? "text-orange-500"
                : "hover:text-orange-500 text-gray-700"
            }`}
          >
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}