import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import { Image, Layers, GraduationCap, Laptop, Sparkles } from "lucide-react";

// Import custom cartoon/anime illustrations
import imgCoding from "../assets/images/gallery_coding_1779948330726.png"; 
import imgMentorship from "../assets/images/gallery_mentorship_1779948354386.png";
import imgRobot from "../assets/images/gallery_robot_1779948305676.png";
import imgDebate from "../assets/images/gallery_debate_1779948374580.png";
import imgVocational from "../assets/images/gallery_vocational_1779948404123.png";
import imgOutreach from "../assets/images/gallery_outreach_1779948422257.png";

export default function Gallery() {
  const [filter, setFilter] = useState("all");

  const filterTabs = [
    { id: "all", label: "All Photos", icon: Layers },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "career", label: "Career Labs", icon: Laptop },
    { id: "mentorship", label: "Mentorship", icon: Sparkles },
  ];

  const galleryItems = [
    {
      url: imgCoding,
      category: "career",
      title: "Digital Leadership Hackathon",
      desc: "Young women developing code solutions to impact local neighborhoods.",
    },
    {
      url: imgMentorship,
      category: "mentorship",
      title: "Founders Roundtable Series",
      desc: "Executive women outlining funding, strategy, and business scale metrics.",
    },
    {
      url: imgRobot,
      category: "education",
      title: "Science & Engineering Camp",
      desc: "Girls assembling robotics prototypes during summer tech bootcamps.",
    },
    {
      url: imgDebate,
      category: "education",
      title: "Inter-School Debate Guild",
      desc: "High school debate collectives building argumentation, logic, and poise.",
    },
    {
      url: imgVocational,
      category: "career",
      title: "Vocational Skills Center",
      desc: "Advanced industrial mechanics and logistics programs for young innovators.",
    },
    {
      url: imgOutreach,
      category: "mentorship",
      title: "Community Outreach Circle",
      desc: "Weekly physical solidarity meetups supporting safety and healthcare metrics.",
    },
  ];

  const filteredItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#F3E8FF]/20 dark:bg-brand-dark-bg/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-sm font-bold tracking-[0.25em] text-brand-pink uppercase mb-3 block">
            Impact Chronicles
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#6B21A8] dark:text-white mb-6">
            Empowering Moments
          </h2>
          <div className="h-1.5 w-16 bg-linear-to-r from-brand-purple to-brand-pink rounded-full mx-auto" />
        </AnimatedSection>

        {/* Filter Navigation Menu */}
        <AnimatedSection className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {filterTabs.map((tab) => {
            const TabIcon = tab.icon;
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  isSelected
                    ? "bg-linear-to-r from-brand-purple to-brand-pink text-white shadow-md scale-102"
                    : "bg-white dark:bg-brand-dark-card text-gray-600 dark:text-gray-300 border border-[#6B21A8]/15 dark:border-gray-800 hover:border-brand-pink/30 hover:text-brand-purple dark:hover:text-brand-pink"
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </AnimatedSection>

        {/* Dynamic Image Grid */}
        <AnimatedSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="group relative h-96 rounded-2xl overflow-hidden shadow-md border border-[#6B21A8]/10 dark:border-gray-800 bg-white dark:bg-brand-dark-card transition-all duration-300 hover:shadow-2xl"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Dynamic bottom gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />
              
              {/* Image content on hover/state */}
              <div className="absolute inset-x-0 bottom-0 p-6 text-white flex flex-col justify-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[10px] font-sans font-extrabold uppercase tracking-[0.2em] text-brand-pink mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-purple-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-normal max-w-sm">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </AnimatedSection>

      </div>
    </section>
  );
}
