import React from "react";
import { Facebook, Instagram, Linkedin, Twitter, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Programs", href: "#programs" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com", color: "hover:text-amber-500 hover:scale-110" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com", color: "hover:text-brand-pink hover:scale-110" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com", color: "hover:text-brand-pink hover:scale-110" },
    { name: "Twitter/X", icon: Twitter, href: "https://twitter.com", color: "hover:text-brand-pink/50 hover:scale-110" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300 py-16 transition-colors duration-300 relative overflow-hidden">
      {/* Mini background accent glow */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start mb-12">
          
          {/* Logo Block */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, "#home")}
              className="inline-flex items-center gap-2 group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-full bg-linear-to-tr from-brand-purple to-brand-pink flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
                <span className="font-serif">S</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-extrabold text-lg sm:text-xl tracking-wide text-white">
                  She Can
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-sans font-bold -mt-1">
                  Foundation
                </span>
              </div>
            </a>
            
            <p className="font-sans text-sm text-slate-400 max-w-sm leading-relaxed">
              We believe in a world where every girl has the opportunity to learn, lead, and thrive. Rebuilding futures through modern technology and community.
            </p>
            
            <p className="font-sans text-xs font-bold text-brand-pink tracking-widest uppercase italic">
              "She Can. She Will. She Does."
            </p>
          </div>

          {/* Quick Links Block */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans font-extrabold text-xs uppercase tracking-[0.2em] text-white">
              Navigation
            </h4>
            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm text-slate-400 hover:text-white transition-colors py-0.5"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links Block */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans font-extrabold text-xs uppercase tracking-[0.2em] text-white">
              Socia-Media Solidarities
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const SocialIcon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-10 h-10 rounded-lg bg-slate-800/80 border border-slate-700/50 flex items-center justify-center text-slate-400 transition-all duration-300 cursor-pointer ${social.color}`}
                    title={`Follow She Can on ${social.name}`}
                  >
                    <SocialIcon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
            <p className="font-sans text-xs text-slate-500 pt-2 selection:bg-brand-pink">
              Follow us to keep updated on our camps, workshops, and weekly stories.
            </p>
          </div>

        </div>

        {/* Bottom Line Copyright Block */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-slate-500">
            © 2025 She Can Foundation. All Rights Reserved.
          </p>
          <p className="font-sans text-xs text-slate-500 flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-brand-pink fill-current" /> for social equity.
          </p>
        </div>

      </div>
    </footer>
  );
}
