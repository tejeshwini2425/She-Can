import AnimatedSection from "./AnimatedSection";
import { BookOpen, Briefcase, Users, CheckCircle } from "lucide-react";

export default function Programs() {
  const programs = [
    {
      emoji: "📚",
      icon: BookOpen,
      title: "Education & Skill Building",
      desc: "Providing localized scholarships, rigorous coding bootcamps, leadership modules, and high-impact digital literacy training for underprivileged girls.",
      points: [
        "Digital literacy & hardware coding basics",
        "Secondary school scholarship matching",
        "Empathetic creative writing bootcamps",
      ],
      lightBg: "bg-purple-50",
      accent: "text-brand-purple dark:text-brand-pink border-brand-purple/20",
    },
    {
      emoji: "💼",
      icon: Briefcase,
      title: "Career & Entrepreneurship",
      desc: "Bridging structural gaps by connecting women to micro-financing channels, intensive incubation workshops, resume writing reviews, and live mock interview pairings.",
      points: [
        "Business plan incubation & pitch circles",
        "Industry-allied corporate linkages",
        "Vocational placement programs",
      ],
      lightBg: "bg-pink-50",
      accent: "text-brand-pink border-brand-pink/20",
    },
    {
      emoji: "🤝",
      icon: Users,
      title: "Community & Mentorship",
      desc: "Connecting upcoming leaders with established executives, health resources, safe physical dialogue circles, and supportive networks that empower continuous growth.",
      points: [
        "1-on-1 industry executive pairings",
        "Safe-space legal & mental health advice",
        "Peer solidarity circles",
      ],
      lightBg: "bg-purple-50/50",
      accent: "text-purple-600 dark:text-purple-300 border-purple-200/50",
    },
  ];

  return (
    <section id="programs" className="py-20 sm:py-28 bg-white dark:bg-brand-dark-card transition-colors duration-300 relative overflow-hidden">
      {/* Curved background accent circle */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-pink/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-sm font-bold tracking-[0.25em] text-brand-pink uppercase mb-3 block">
            Catalytic Initiatives
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#6B21A8] dark:text-white mb-6 leading-tight">
            Our Core Programs
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#4A1D73]/80 dark:text-gray-300 leading-relaxed">
            By executing targeted initiatives, we dismantle systemic social limits. We provide women and young girls with direct tools to step up and lead.
          </p>
        </AnimatedSection>

        {/* Programs Grid */}
        <AnimatedSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, idx) => {
            const Icon = program.icon;
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between h-full rounded-2xl p-8 bg-white/70 dark:bg-brand-dark-bg border border-[#6B21A8]/10 dark:border-gray-800/60 hover:bg-white dark:hover:bg-brand-dark-hover/90 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              >
                {/* Visual Accent Colored Bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-brand-purple to-brand-pink rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Icon Block */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#F3E8FF]/30 dark:bg-brand-dark-card flex items-center justify-center text-xl shadow-md border border-[#6B21A8]/10 dark:border-gray-800">
                      <span>{program.emoji}</span>
                    </div>
                    {/* Secondary Lucide Icon for a sleek visual touch */}
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-brand-pink transition-colors duration-300" />
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#6B21A8] dark:text-white mb-4 group-hover:text-brand-pink dark:group-hover:text-brand-pink transition-colors">
                    {program.title}
                  </h3>

                  <p className="font-sans text-sm text-[#4A1D73]/80 dark:text-gray-300 leading-relaxed mb-6">
                    {program.desc}
                  </p>
                </div>

                {/* Bullets Block */}
                <ul className="space-y-3 pt-4 border-t border-[#6B21A8]/10 dark:border-gray-800/80">
                  {program.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-brand-pink flex-shrink-0 mt-0.5" />
                      <span className="font-sans text-xs text-[#4A1D73]/70 dark:text-gray-400 font-medium">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </AnimatedSection>

      </div>
    </section>
  );
}
