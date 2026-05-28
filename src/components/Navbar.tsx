import React, { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, Landmark } from "lucide-react";

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  activeSection: string;
}

export default function Navbar({
  isDarkMode,
  toggleDarkMode,
  activeSection,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Programs", href: "#programs" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-brand-dark-bg/95 shadow-md backdrop-blur-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-2 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-linear-to-tr from-brand-purple to-brand-pink flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
              <span className="font-serif">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-extrabold text-lg sm:text-xl tracking-wide bg-linear-to-r from-brand-purple to-brand-pink bg-clip-text text-transparent dark:from-brand-purple-light dark:to-brand-pink">
                She Can
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 font-sans font-bold -mt-1">
                Foundation
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`font-sans font-medium text-sm transition-colors duration-200 relative py-1 ${
                      isActive
                        ? "text-brand-purple dark:text-brand-pink font-bold"
                        : "text-gray-600 hover:text-brand-purple dark:text-gray-300 dark:hover:text-brand-pink"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-linear-to-r from-brand-purple to-brand-pink rounded-full" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Dark Mode and CTA */}
            <div className="flex items-center gap-4 border-l border-gray-200 dark:border-gray-800 pl-4">
              <button
                onClick={toggleDarkMode}
                id="desktop-dark-mode-toggle"
                className="p-2 rounded-full cursor-pointer hover:bg-gray-100 dark:hover:bg-brand-dark-hover text-gray-600 dark:text-gray-300 transition-colors"
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
              </button>

              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className="bg-linear-to-r from-brand-purple to-brand-pink hover:from-brand-pink hover:to-brand-purple text-white font-sans font-bold text-xs uppercase tracking-wider py-2.5 px-5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Get Involved
              </a>
            </div>
          </div>

          {/* Mobile menu button and dark mode */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggleDarkMode}
              id="mobile-dark-mode-toggle"
              className="p-2 mr-1 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-brand-dark-hover transition-colors"
              title="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-toggle"
              className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-brand-dark-hover transition-colors focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-[60px] z-40 bg-white dark:bg-brand-dark-bg transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-6 py-8 gap-5 h-full overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-sans font-bold text-lg py-2 border-b border-gray-100 dark:border-gray-800 ${
                  isActive
                    ? "text-brand-purple dark:text-brand-pink"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className="mt-4 bg-linear-to-r from-brand-purple to-brand-pink text-white font-sans font-bold text-center py-3 rounded-full shadow-md uppercase tracking-wider text-sm"
          >
            Get Involved
          </a>
          <div className="mt-auto text-center text-xs text-gray-400 dark:text-gray-500 font-sans">
            "She Can. She Will. She Does."
          </div>
        </div>
      </div>
    </nav>
  );
}
