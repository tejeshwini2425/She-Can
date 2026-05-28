import AnimatedSection from "./AnimatedSection";
import aboutImg from "../assets/images/about_illustration_1779948287358.png";

export default function About() {
  const stats = [
    {
      value: "500+",
      label: "Women Empowered",
      desc: "Provided with education scholarships and career-placement pathways.",
      color: "from-purple-100 to-purple-200 dark:from-brand-purple/20 dark:to-brand-purple/10",
      accent: "text-brand-purple dark:text-brand-pink",
    },
    {
      value: "20+",
      label: "Active Programs",
      desc: "Bootcamps launching businesses, vocational courses, and support circles.",
      color: "from-pink-100 to-pink-200 dark:from-brand-pink/10 dark:to-brand-pink/5",
      accent: "text-brand-pink",
    },
    {
      value: "10",
      label: "Metropolitan Cities",
      desc: "Spread active chapters to organize community-driven initiatives nationwide.",
      color: "from-purple-50 to-pink-100 dark:from-brand-dark-hover/40 dark:to-brand-purple-dark/10",
      accent: "text-purple-600 dark:text-purple-300",
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#F3E8FF]/20 dark:bg-brand-dark-bg/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Animated Wrapper */}
        <AnimatedSection className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image Block: Left Column on Desktop */}
          <div className="lg:col-span-5 relative group">
            {/* Visual offset background grid */}
            <div className="absolute -inset-4 rounded-3xl bg-linear-to-tr from-brand-purple/20 to-brand-pink/20 blur-xl opacity-75 dark:opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 dark:border-brand-purple-dark/30 transform hover:scale-[1.01] transition-transform duration-500 bg-white dark:bg-brand-dark-card p-2">
              <img
                src={aboutImg}
                alt="Young woman studying and learning anime illustration"
                className="w-full h-auto aspect-4/3 object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Overlay mini card */}
            <div className="absolute -bottom-6 -right-4 bg-white dark:bg-brand-dark-card p-4 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800/80 max-w-xs hidden sm:block">
              <p className="font-serif italic text-sm text-brand-purple dark:text-brand-pink font-bold">
                "Empower a woman, and you empower an entire society."
              </p>
            </div>
          </div>

          {/* Text Content Block: Right Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-sm font-bold tracking-[0.25em] text-brand-pink uppercase mb-3">
              Our Essence
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#6B21A8] dark:text-white leading-tight mb-6">
              About She Can Foundation
            </h2>
            
            <p className="font-sans text-base text-[#4A1D73]/85 dark:text-gray-300 leading-relaxed mb-4">
              {`She Can Foundation is a non-profit organization dedicated to breaking barriers and building futures for women and girls across India. Through education, mentorship, and community support, we believe every woman has the power to transform her life and her world.`}
            </p>
            
            <p className="font-sans text-base text-[#4A1D73]/85 dark:text-gray-300 leading-relaxed mb-6">
              Our comprehensive approach centers on delivering critical resources, professional acceleration, and localized platforms. By bridging the workspace accessibility gap and equipping girls with digital leadership tools, we activate a multi-generational cycle of independence and prosperity.
            </p>

            <div className="h-1.5 w-20 bg-linear-to-r from-brand-purple to-brand-pink rounded-full mb-2" />
          </div>
        </AnimatedSection>

        {/* Statistical cards layout grid */}
        <div className="mt-16 sm:mt-24">
          <AnimatedSection className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl p-8 bg-white dark:bg-brand-dark-card border border-[#6B21A8]/10 dark:border-gray-800/80 hover:border-brand-pink/25 dark:hover:border-brand-pink/20 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 block"
              >
                <div className="flex flex-col h-full">
                  <span className={`font-serif text-4xl sm:text-5xl font-black ${stat.accent} mb-3 tracking-tight`}>
                    {stat.value}
                  </span>
                  <h3 className="font-sans font-bold text-[#6B21A8] dark:text-white text-lg mb-2 group-hover:text-brand-pink dark:group-hover:text-brand-pink transition-colors">
                    {stat.label}
                  </h3>
                  <p className="font-sans text-sm text-[#4A1D73]/70 dark:text-gray-400 leading-relaxed mt-auto">
                    {stat.desc}
                  </p>
                </div>
              </div>
            ))}
          </AnimatedSection>
        </div>

      </div>
    </section>
  );
}
