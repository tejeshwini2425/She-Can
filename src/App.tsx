import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import Gallery from "./components/Gallery";
import Volunteer from "./components/Volunteer";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    // Safely check server environment checks
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) {
        return saved === "dark";
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const [activeSection, setActiveSection] = useState("home");

  // Sync theme class to document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  // Track active section for top-level navbar indicators
  useEffect(() => {
    const sections = ["home", "about", "programs", "gallery", "contact"];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160; // Offset for sticky navbar response detection

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="bg-[#F3E8FF] text-[#4A1D73] dark:bg-brand-dark-bg dark:text-gray-100 min-h-screen font-sans transition-colors duration-300 antialiased selection:bg-brand-pink/35">
      {/* Dynamic Header */}
      <Navbar
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        activeSection={activeSection}
      />

      {/* Website Sections */}
      <main>
        <Hero />
        <About />
        <Programs />
        <Gallery />
        <Volunteer />
        <Contact />
      </main>

      {/* Dynamic Footer */}
      <Footer />
    </div>
  );
}
