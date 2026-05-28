import React, { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import { Mail, Phone, MapPin, CheckCircle, ArrowRight } from "lucide-react";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  message: string;
  purpose: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    message: "",
    purpose: "volunteer",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    // Clear the error for this field as they type
    if (errors[id as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [id]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!form.fullName.trim()) {
      newErrors.fullName = "Full Name is required.";
    }
    
    if (!form.email.trim()) {
      newErrors.email = "Email Address is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        newErrors.email = "Please specify a valid email address (e.g., mail@example.com).";
      }
    }
    
    if (!form.message.trim()) {
      newErrors.message = "Message cannot be empty.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate API submit delay
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 800);
    }
  };

  const resetForm = () => {
    setForm({
      fullName: "",
      email: "",
      phone: "",
      message: "",
      purpose: "volunteer",
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white dark:bg-brand-dark-card transition-colors duration-300 border-t border-[#6B21A8]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-[0.25em] text-brand-pink uppercase mb-3 block">
            Connect
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#6B21A8] dark:text-white mb-6">
            Get In Touch
          </h2>
          <p className="font-sans text-base text-[#4A1D73]/80 dark:text-gray-300">
            Have questions about volunteering or want to partner? Drop us a line and let's craft change together.
          </p>
          <div className="h-1.5 w-16 bg-linear-to-r from-brand-purple to-brand-pink rounded-full mx-auto mt-6" />
        </AnimatedSection>

        {/* Form and Contact Details Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Metadata Contact Pillars: Left Block */}
          <div className="lg:col-span-5 space-y-8">
            <AnimatedSection className="bg-[#F3E8FF]/30 dark:bg-brand-dark-bg/60 p-8 rounded-2xl border border-[#6B21A8]/10 dark:border-gray-800/60 shadow-sm">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#6B21A8] dark:text-white mb-6">
                Corporate Headquarters
              </h3>
              
              <div className="space-y-6">
                
                {/* Physical Location */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-purple-light dark:bg-brand-purple-dark flex items-center justify-center text-brand-purple dark:text-brand-pink flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-[#4A1D73] dark:text-white">Visit Our Chapter</h4>
                    <p className="font-sans text-sm text-[#4A1D73]/70 dark:text-gray-400 mt-1 leading-normal">
                      Suite 304, Imperial Tower, MG Road, Bengaluru, Karnataka, 560001, India
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-purple-light dark:bg-brand-purple-dark flex items-center justify-center text-brand-purple dark:text-brand-pink flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-[#4A1D73] dark:text-white">Electronic Support</h4>
                    <p className="font-sans text-sm text-gray-500 dark:text-gray-400 mt-1">
                      connect@shecanfoundation.org
                    </p>
                  </div>
                </div>

                {/* Hotlines */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-purple-light dark:bg-brand-purple-dark flex items-center justify-center text-brand-purple dark:text-brand-pink flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-[#4A1D73] dark:text-white">Call Center</h4>
                    <p className="font-sans text-sm text-[#4A1D73]/70 dark:text-gray-400 mt-1">
                      +91 (80) 4567 8901
                    </p>
                  </div>
                </div>

              </div>
            </AnimatedSection>
            
            {/* Soft decorative badge card */}
            <div className="p-8 rounded-2xl bg-linear-to-tr from-brand-purple/10 to-brand-pink/10 border border-brand-purple/15 dark:border-brand-purple/10 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-pink/10 rounded-full blur-2xl" />
              <p className="font-serif italic text-base text-brand-purple dark:text-brand-pink font-extrabold mb-1">
                "She Can. She Will. She Does."
              </p>
              <p className="font-sans text-xs text-[#4A1D73]/70 dark:text-gray-400">
                Join our supportive network and be the guide she deserves.
              </p>
            </div>
          </div>

          {/* Interactive Form: Right Block */}
          <div className="lg:col-span-7">
            <AnimatedSection className="bg-[#F3E8FF]/30 dark:bg-brand-dark-bg/60 p-8 sm:p-10 rounded-2xl shadow-xl border border-[#6B21A8]/10 dark:border-gray-800">
              
              {isSubmitted ? (
                /* Success Message */
                <div className="text-center py-10 space-y-6 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-3">
                      Submission Received!
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed max-w-sm mx-auto">
                      ✅ Thank you! Your message has been submitted successfully. We'll be in touch soon.
                    </p>
                  </div>
                  <button
                    onClick={resetForm}
                    className="mt-4 px-6 py-2.5 font-sans font-bold text-xs uppercase tracking-wider bg-linear-to-r from-brand-purple to-brand-pink text-white rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                /* Contact Form */
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Row One: Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-[#6B21A8] dark:text-gray-400 mb-2 font-sans">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        value={form.fullName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-brand-dark-card border text-sm text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-pink/30 focus:border-brand-pink transition-all ${
                          errors.fullName
                            ? "border-red-500 focus:ring-red-500/30 focus:border-red-500"
                            : "border-[#6B21A8]/15 dark:border-gray-800"
                        }`}
                        placeholder="Tejeshwini Rajendran"
                      />
                      {errors.fullName && (
                        <p className="text-red-500 text-xs font-medium font-sans mt-2 ml-1 leading-normal">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#6B21A8] dark:text-gray-400 mb-2 font-sans">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="email"
                        value={form.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-brand-dark-card border text-sm text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-pink/30 focus:border-brand-pink transition-all ${
                          errors.email
                            ? "border-red-500 focus:ring-red-500/30 focus:border-red-500"
                            : "border-[#6B21A8]/15 dark:border-gray-800"
                        }`}
                        placeholder="sample@domain.com"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs font-medium font-sans mt-2 ml-1 leading-normal">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row Two: Optional Phone & Drodown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#6B21A8] dark:text-gray-400 mb-2 font-sans">
                        Phone Number <span className="text-gray-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={form.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-[#6B21A8]/15 dark:border-gray-800 rounded-xl bg-white/90 dark:bg-brand-dark-card text-sm text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-pink/30 focus:border-brand-pink transition-all"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label htmlFor="purpose" className="block text-xs font-bold uppercase tracking-wider text-[#6B21A8] dark:text-gray-400 mb-2 font-sans">
                        I Want To...
                      </label>
                      <select
                        id="purpose"
                        value={form.purpose}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-[#6B21A8]/15 dark:border-gray-800 rounded-xl bg-white/90 dark:bg-brand-dark-card text-sm text-[#4A1D73] dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-pink/30 focus:border-brand-pink transition-all"
                      >
                        <option value="volunteer">Volunteer my time</option>
                        <option value="donate">Make a donation</option>
                        <option value="partner">Partner on programming</option>
                        <option value="hi">Just say hi!</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#6B21A8] dark:text-gray-400 mb-2 font-sans">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      value={form.message}
                      onChange={handleInputChange}
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-brand-dark-card border text-sm text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-pink/30 focus:border-brand-pink transition-all ${
                        errors.message
                          ? "border-red-500 focus:ring-red-500/30 focus:border-red-500"
                          : "border-[#6B21A8]/15 dark:border-gray-800"
                      }`}
                      placeholder="Hi, I am interested in contributing to..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs font-medium font-sans mt-2 ml-1 leading-normal">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="contact-form-submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-linear-to-r from-brand-pink to-brand-purple hover:from-brand-purple hover:to-brand-pink text-white font-sans font-extrabold uppercase tracking-wider text-xs rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    ) : (
                      <>
                        Send Message <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                </form>
              )}

            </AnimatedSection>
          </div>

        </div>

      </div>
    </section>
  );
}
