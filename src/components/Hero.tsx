import React, { useEffect, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import heroBg from "../assets/images/hero_cartoon_1779948260098.png";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 sm:py-32"
    >
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Empowering women leaders working together anime cartoon illustration"
          className="w-full h-full object-cover object-center scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Dual layered gradient overlays for maximal text legibility and rich tone */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/95 via-brand-purple/80 to-brand-pink/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark-bg via-brand-purple-dark/40 to-black/30" />
      </div>

      {/* Decorative floating blurred spots */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-brand-pink/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-brand-purple-light/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: "6s" }} />

      {/* Content wrapper */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        {/* Slogan pill badge */}
        <div
          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8 transition-all duration-1000 transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-brand-pink animate-ping" />
          <span className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-brand-pink-dark dark:text-brand-pink">
            She Can. She Will. She Does.
          </span>
        </div>

        {/* Hero Title */}
        <h1
          className={`font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7.5xl font-extrabold tracking-tight mb-6 transition-all duration-1000 delay-200 transform leading-[1.1] ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Empowering Women, <br />
          <span className="bg-linear-to-r from-pink-300 via-brand-pink to-brand-purple-light bg-clip-text text-transparent">
            Changing the World
          </span>
        </h1>

        {/* Hero Paragraph */}
        <p
          className={`max-w-2xl mx-auto font-sans text-base sm:text-lg md:text-xl text-purple-100/90 leading-relaxed mb-10 transition-all duration-1000 delay-400 transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          We believe in a world where every girl has the opportunity to learn,
          lead, and thrive. Through skills, community growth pipelines, and systemic mentorship, we break barriers.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-600 transform ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <button
            onClick={(e) => handleScrollTo(e, "#contact")}
            className="w-full sm:w-auto px-8 py-4 font-sans font-bold uppercase tracking-wider text-sm bg-linear-to-r from-brand-pink to-brand-purple hover:from-brand-purple hover:to-brand-pink text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 group"
          >
            Join Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={(e) => handleScrollTo(e, "#about")}
            className="w-full sm:w-auto px-8 py-4 font-sans font-bold uppercase tracking-wider text-sm bg-white/10 hover:bg-white/20 border border-white/30 hover:border-white/50 text-white rounded-full transition-all duration-300 backdrop-blur-sm cursor-pointer"
          >
            Learn More
          </button>
        </div>
      </div>
      
      {/* Wave bottom separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] text-slate-50 dark:text-brand-dark-bg fill-current"
        >
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.3,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V120H0Z"></path>
        </svg>
      </div>
    </section>
  );
}
