import React from "react";
import AnimatedSection from "./AnimatedSection";
import { Sparkles } from "lucide-react";

export default function Volunteer() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const contactForm = document.querySelector("#contact");
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: "smooth" });
      // Focus on the first element if possible
      const fullNameInput = document.querySelector("#fullName") as HTMLInputElement;
      if (fullNameInput) {
        setTimeout(() => fullNameInput.focus(), 600);
      }
    }
  };

  return (
    <section className="relative py-20 sm:py-24 bg-linear-to-r from-brand-purple to-brand-purple-dark text-white overflow-hidden">
      {/* Dynamic background accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-pink/15 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Minimalist modern grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <AnimatedSection className="flex flex-col items-center">
          
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-brand-pink mb-6 backdrop-blur-md border border-white/20 animate-bounce" style={{ animationDuration: "3s" }}>
            <Sparkles className="w-6 h-6" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black mb-6 tracking-tight">
            Be the Change
          </h2>

          <p className="font-sans text-base sm:text-lg md:text-xl text-purple-100 leading-relaxed max-w-2xl mb-10">
            {`Every action counts. Whether you donate your time, expertise, or resources, you become a fundamental pillar of our collective mission to uplift women across the nation. Together, we can build a world of equality.`}
          </p>

          <button
            onClick={handleScrollToContact}
            className="px-10 py-4 cursor-pointer font-sans font-extrabold uppercase tracking-wider text-sm bg-brand-pink hover:bg-white hover:text-brand-purple text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 active:scale-98"
          >
            Volunteer Now
          </button>

        </AnimatedSection>
      </div>
    </section>
  );
}
