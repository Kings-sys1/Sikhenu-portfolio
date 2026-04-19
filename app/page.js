"use client";
import Image from "next/image";
import { LuSend } from "react-icons/lu";
import { IoLogoInstagram } from "react-icons/io5";
import { LuGithub } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { FiExternalLink } from "react-icons/fi";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [displayFirstName, setDisplayFirstName] = useState("");
  const [displayLastName, setDisplayLastName] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [typingComplete, setTypingComplete] = useState(false);
  const firstName = "Agiesikhenu";
  const lastName = "Isah";
  const [firstNameIndex, setFirstNameIndex] = useState(0);
  const [lastNameIndex, setLastNameIndex] = useState(0);
  const [firstNameDone, setFirstNameDone] = useState(false);

  /**
   * Typing animation for first name
   */
  useEffect(() => {
    if (firstNameIndex < firstName.length) {
      const timeout = setTimeout(() => {
        setDisplayFirstName((prev) => prev + firstName[firstNameIndex]);
        setFirstNameIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      setFirstNameDone(true);
    }
  }, [firstNameIndex, firstName]);

  /**
   * Typing animation for last name
   */
  useEffect(() => {
    if (firstNameDone && lastNameIndex < lastName.length) {
      const timeout = setTimeout(() => {
        setDisplayLastName((prev) => prev + lastName[lastNameIndex]);
        setLastNameIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else if (firstNameDone && lastNameIndex === lastName.length) {
      setTypingComplete(true);
    }
  }, [firstNameDone, lastNameIndex, lastName]);

  /**
   * Blinking cursor effect
   */
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  /**
   * Smooth scroll to section with offset for fixed navbar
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
   * Handles form submission to Cloudflare worker
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);

    try {
      const response = await fetch(
        "https://formzero.sikhenu-dev.workers.dev/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        setSubmitStatus("success");
        e.target.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <main className="bg-[#0B1D2A]">
      {/* Hero Section */}
      <section className="min-h-screen pt-30 py-25">
        <div id="home" className="flex items-center justify-center overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 lg:pt-20 w-full">
            <h3 className="text-center text-3xl md:text-7xl lg:text-6xl font-extrabold text-white mb-2 tracking-tight">
              Hi, I'm
            </h3>
            
            {/* Typing Animation Container */}
            <div className="text-center w-full">
              <div className="inline-block max-w-full">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight">
                  <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2">
                    <span className="text-orange-500 whitespace-nowrap">
                      {displayFirstName}
                    </span>
                    <span className="text-white whitespace-nowrap inline-flex items-center">
                      {displayLastName}
                      {!typingComplete && (
                        <span
                          className={`inline-block w-[3px] h-[0.9em] bg-orange-500 ml- align-middle ${
                            showCursor ? "opacity-100" : "opacity-0"
                          } transition-opacity duration-100`}
                        />
                      )}
                    </span>
                  </div>
                </h1>
              </div>
            </div>
            
            <div className="mt-3">
              <p className="text-gray-400 text-center text-xl md:text-3xl max-w-2xl mx-auto leading-relaxed">
                Web Developer
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 w-full">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-10 py-3 bg-orange-500 text-white md:text-lg rounded-lg font-medium hover:bg-orange-600 transition-all duration-400 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/20 w-full sm:w-auto"
              >
                View Projects
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className="px-10 py-3 relative overflow-hidden group text-orange-500 rounded-lg font-medium border-2 border-orange-500 hover:scale-105 w-full sm:w-auto"
              >
                <span className="relative group-hover:text-black transition-colors z-5 duration-500 md:text-lg">
                  Contact Me
                </span>
                <span className="absolute left-0 top-0 h-full w-full bg-white transform scale-x-0 origin-left transition-transform duration-500 ease-in-out group-hover:scale-x-100"></span>
              </button>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div id="about" className="mt-30 px-6 lg:px-20 mx-auto scroll-mt-40">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-0.5 bg-orange-500"></div>
            <span className="text-orange-500 font-medium tracking-wide">
              INTRODUCTION
            </span>
          </div>

          <h2 className="text-white font-bold text-4xl md:text-5xl mb-6">
            About <span className="text-orange-500">Me</span>
          </h2>

          <div className="space-y-5">
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
              I'm a passionate web developer specializing in building modern,
              responsive, and user-friendly web applications.
            </p>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed border-l-4 border-orange-500 pl-5 italic">
              With expertise in frontend technologies and a keen eye for design,
              I transform ideas into clean, functional digital experiences.
            </p>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              I'm constantly learning and adapting to new technologies to
              deliver exceptional results that make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-5 lg:px-20 py-25 bg-[#0A1823]">
        <h2 className="text-orange-500 font-bold text-4xl md:text-5xl text-center">
          Tech Stack
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          <div className="bg-[#0B1D2A] flex flex-col gap-2 items-center justify-center border border-gray-200/10 rounded-xl p-8 hover:scale-105 hover:bg-[#182225] hover:border-[#3A4A3A] hover:-translate-y-1 overflow-hidden shadow-md transition-transform duration-1000 delay-300 group">
            <div>
              <Image
                src="/html svg.png"
                alt="HTML"
                width={50}
                height={50}
                className="object-cover transition-transform duration-300 group-hover:scale-110 group-hover:brightness-110"
              />
            </div>
            <p className="text-white text-lg font-medium">HTML</p>
          </div>

          <div className="bg-[#0B1D2A] flex flex-col gap-2 items-center justify-center border border-gray-200/10 rounded-xl p-8 hover:scale-105 hover:bg-[#182225] hover:border-[#3A4A3A] hover:-translate-y-1 overflow-hidden shadow-md transition-transform duration-1000 delay-300 group">
            <div>
              <Image
                src="/css.png"
                alt="CSS"
                width={50}
                height={50}
                className="object-cover transition-transform duration-300 group-hover:scale-110 group-hover:brightness-110"
              />
            </div>
            <p className="text-white text-lg font-medium">CSS</p>
          </div>

          <div className="bg-[#0B1D2A] flex flex-col gap-2 items-center justify-center border border-gray-200/10 rounded-xl p-8 hover:scale-105 hover:bg-[#182225] hover:border-[#3A4A3A] hover:-translate-y-1 overflow-hidden shadow-md transition-transform duration-1000 delay-300 group">
            <div>
              <Image
                src="/tailwindcss.png"
                alt="TailwindCSS"
                width={50}
                height={50}
                className="object-cover transition-transform duration-300 group-hover:scale-110 group-hover:brightness-110"
              />
            </div>
            <p className="text-white text-lg font-medium">Tailwind CSS</p>
          </div>

          <div className="bg-[#0B1D2A] flex flex-col gap-2 items-center justify-center border border-gray-200/10 rounded-xl p-8 hover:scale-105 hover:bg-[#182225] hover:border-[#3A4A3A] hover:-translate-y-1 overflow-hidden shadow-md transition-transform duration-1000 delay-300 group">
            <div>
              <Image
                src="/javascript.png"
                alt="JavaScript"
                width={50}
                height={50}
                className="object-cover transition-transform duration-300 group-hover:scale-110 group-hover:brightness-110"
              />
            </div>
            <p className="text-white text-lg font-medium">JavaScript</p>
          </div>

          <div className="bg-[#0B1D2A] flex flex-col gap-2 items-center justify-center border border-gray-200/10 rounded-xl p-8 hover:scale-105 hover:bg-[#182225] hover:border-[#3A4A3A] hover:-translate-y-1 overflow-hidden shadow-md transition-transform duration-1000 delay-300 group">
            <div>
              <Image
                src="/React.png"
                alt="React"
                width={50}
                height={50}
                className="object-cover transition-transform duration-300 group-hover:scale-110 group-hover:brightness-110"
              />
            </div>
            <p className="text-white text-lg font-medium">React</p>
          </div>

          <div className="bg-[#0B1D2A] flex flex-col gap-2 items-center justify-center border border-gray-200/10 rounded-xl p-8 hover:scale-105 hover:bg-[#182225] hover:border-[#3A4A3A] hover:-translate-y-1 overflow-hidden shadow-md transition-transform duration-1000 delay-300 group">
            <div>
              <Image
                src="/Next.js.png"
                alt="Next.js"
                width={50}
                height={50}
                className="object-cover transition-transform duration-300 group-hover:scale-110 group-hover:brightness-110"
              />
            </div>
            <p className="text-white text-lg font-medium">Next.js</p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-5 lg:px-10 py-25">
        <h2 className="text-orange-500 font-bold text-4xl md:text-5xl text-center">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-15 w-full">
          {/* Project 1 - Smart Pantry */}
          <div className="bg-[#0A1823] flex flex-col border border-gray-200/10 rounded-2xl hover:border-[#3A4A3A] overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-1 group h-full">
            <div className="w-full overflow-hidden relative h-48 flex-shrink-0">
              <Image
                src="/smartpantrydashboard.jpg"
                alt="SmartPantry"
                height={500}
                width={500}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Link href="https://smart-pantry-topaz.vercel.app" target="_blank">
                  <span className="text-white font-semibold px-6 py-2 bg-orange-500/25 backdrop-blur-sm rounded-xl shadow-lg cursor-pointer">
                    View Project
                  </span>
                </Link>
              </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
              <div>
                <h3 className="text-white font-bold text-xl mb-2">Smart Pantry</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  A web app designed to help users manage their pantry, track ingredients, and find recipes based on what they already have. Built with a focus on simplicity, efficiency, and reducing food waste.
                </p>
              </div>
              
              <div className="mt-auto pt-4">
                <div className="flex gap-2 flex-wrap mb-3">
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    React
                  </span>
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    Tailwind
                  </span>
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    Node.js
                  </span>
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    REST API
                  </span>
                </div>
                
                <Link href="https://smart-pantry-topaz.vercel.app" target="_blank">
                  <div className="flex justify-end">
                    <div className="rounded-full p-1.5 bg-orange-500/10 hover:bg-orange-500/20 transition-colors cursor-pointer">
                      <FiExternalLink className="text-orange-500 text-base" />
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Project 2 - NaijaBite */}
          <div className="bg-[#0A1823] flex flex-col border border-gray-200/10 rounded-2xl hover:border-[#3A4A3A] overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-1 group h-full">
            <div className="w-full overflow-hidden relative h-48 flex-shrink-0">
              <Image
                src="/Naijabite.jpg"
                alt="NaijaBite"
                height={500}
                width={500}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Link href="https://naija-bite.vercel.app" target="_blank">
                  <span className="text-white font-semibold px-6 py-2 bg-orange-500/25 backdrop-blur-sm rounded-xl shadow-lg cursor-pointer">
                    View Project
                  </span>
                </Link>
              </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
              <div>
                <h3 className="text-white font-bold text-xl mb-2">NaijaBite</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  A visually engaging website for a food business, focused on showcasing products, strengthening brand identity, and delivering a smooth user experience across devices.
                </p>
              </div>
              
              <div className="mt-auto pt-4">
                <div className="flex gap-2 flex-wrap mb-3">
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    React
                  </span>
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    Tailwind
                  </span>
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    Node.js
                  </span>
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    Firebase
                  </span>
                </div>
                
                <Link href="https://naija-bite.vercel.app" target="_blank">
                  <div className="flex justify-end">
                    <div className="rounded-full p-1.5 bg-orange-500/10 hover:bg-orange-500/20 transition-colors cursor-pointer">
                      <FiExternalLink className="text-orange-500 text-base" />
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Project 3 - Task Management App */}
          <div className="bg-[#0A1823] flex flex-col border border-gray-200/10 rounded-2xl hover:border-[#3A4A3A] overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-1 group h-full">
            <div className="w-full overflow-hidden relative h-48 flex-shrink-0">
              <Image
                src="/15min.png"
                alt="Task Management App"
                height={500}
                width={500}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-semibold px-6 py-2 bg-gray-600/80 backdrop-blur-sm rounded-xl shadow-lg">
                  Coming Soon
                </span>
              </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
              <div>
                <h3 className="text-white font-bold text-xl mb-2">Task Management App</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Collaborative task management tool with real-time updates and team features, designed to help users stay organized, prioritize work, and boost productivity.
                </p>
              </div>
              
              <div className="mt-auto pt-4">
                <div className="flex gap-2 flex-wrap mb-3">
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    React
                  </span>
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    Tailwind
                  </span>
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    Next.js
                  </span>
                </div>
                
                <div className="flex justify-end">
                  <div className="rounded-full p-1.5 bg-orange-500/10 hover:bg-orange-500/20 transition-colors cursor-pointer">
                    <FiExternalLink className="text-orange-500 text-base" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project 4 - AI Content Generator */}
          <div className="bg-[#0A1823] flex flex-col border border-gray-200/10 rounded-2xl hover:border-[#3A4A3A] overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-1 group h-full">
            <div className="w-full overflow-hidden relative h-48 flex-shrink-0">
              <Image
                src="/rawfoods.jpg"
                alt="AI Content Generator"
                height={500}
                width={500}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-semibold px-6 py-2 bg-gray-600/80 backdrop-blur-sm rounded-xl shadow-lg">
                  Coming Soon
                </span>
              </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
              <div>
                <h3 className="text-white font-bold text-xl mb-2">AI Content Generator</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  A web application that generates text content using AI, allowing users to quickly create ideas, drafts, and written material through an intuitive interface.
                </p>
              </div>
              
              <div className="mt-auto pt-4">
                <div className="flex gap-2 flex-wrap mb-3">
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    React
                  </span>
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    Tailwind
                  </span>
                  <span className="rounded-full px-2.5 py-1 bg-orange-500/10 text-xs border border-orange-500/40 text-orange-500">
                    Next.js
                  </span>
                </div>
                
                <div className="flex justify-end">
                  <div className="rounded-full p-1.5 bg-orange-500/10 hover:bg-orange-500/20 transition-colors cursor-pointer">
                    <FiExternalLink className="text-orange-500 text-base" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-5 lg:px-20 py-25 bg-[#0A1823] relative">
        <h2 className="text-orange-500 font-bold text-4xl md:text-5xl text-center">
          Contact <span className="text-white">Me</span>
        </h2>

        <p className="text-gray-400 text-center mt-2">
          Have a project in mind? Let's work together!
        </p>

        {/* Toast notification for successful form submission */}
        {submitStatus === "success" && (
          <div className="fixed top-24 right-4 z-50 transition-all duration-300">
            <div className="bg-[#0B1D2A] border-l-4 border-orange-500 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3">
              <div className="bg-orange-500/20 rounded-full p-1">
                <svg
                  className="w-5 h-5 text-orange-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-orange-500">Message Sent!</p>
                <p className="text-sm text-gray-400">
                  I'll get back to you soon.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Toast notification for form submission error */}
        {submitStatus === "error" && (
          <div className="fixed top-24 right-4 z-50 transition-all duration-300">
            <div className="bg-[#0B1D2A] border-l-4 border-red-500 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3">
              <div className="bg-red-500/20 rounded-full p-1">
                <svg
                  className="w-5 h-5 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-red-500">Failed to Send</p>
                <p className="text-sm text-gray-400">Please try again.</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 mx-auto max-w-2xl">
          <div>
            <label className="text-white font-semibold">Name</label>
            <input
              type="text"
              name="name"
              required
              className="w-full h-13 border border-gray-200/10 rounded-xl mt-2 bg-[#0B1D2A] outline-none focus:border focus:border-orange-500 text-white px-3"
            />
          </div>

          <div className="mt-5">
            <label className="text-white font-semibold">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full h-13 border border-gray-200/10 rounded-xl mt-2 bg-[#0B1D2A] outline-none focus:border focus:border-orange-500 text-white px-3"
            />
          </div>

          <div className="mt-5">
            <label className="text-white font-semibold">Message</label>
            <textarea
              name="message"
              required
              className="w-full h-40 border border-gray-200/10 rounded-xl mt-2 bg-[#0B1D2A] outline-none focus:border focus:border-orange-500 text-white p-3 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="text-white bg-orange-500 w-full h-14 rounded-xl font-semibold shadow-lg mt-5 transition-transform hover:scale-102 duration-100 flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
            <LuSend className="text-xl" />
          </button>
        </form>

        {/* Social media links section */}
        <div className="mt-10 flex gap-6 justify-center items-center">
          <a
            href="https://www.instagram.com/sikhenu"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="p-3 rounded-full bg-[#0B1D2A] border border-gray-300/10 hover:scale-110 transition-transform duration-200 hover:-translate-y-1">
              <IoLogoInstagram className="text-white text-3xl" />
            </div>
          </a>

          <a href="https://github.com/Kings-sys1" target="_blank" rel="noopener noreferrer">
            <div className="p-3 rounded-full bg-[#0B1D2A] border border-gray-300/10 hover:scale-110 transition-transform duration-200 hover:-translate-y-1">
              <LuGithub className="text-white text-3xl" />
            </div>
          </a>

          <a href="mailto:sikhenu.dev@gmail.com">
            <div className="p-3 rounded-full bg-[#0B1D2A] border border-gray-300/10 hover:scale-110 transition-transform duration-200 hover:-translate-y-2">
              <MdOutlineMailOutline className="text-white text-3xl" />
            </div>
          </a>
        </div>
      </section>
    </main>
  );
}