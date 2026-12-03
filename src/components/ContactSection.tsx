"use client";

import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "motion/react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import SectionTitle from "./SectionTitle";
import { MapPin, Phone, Globe, CheckCircle, Factory, AlertCircle } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const y = useSpring(rawY, { damping: 25, stiffness: 120 });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setErrorMessage(null);
    try {
      const formData = new FormData();
      formData.append("access_key", "9fd5e791-ae9e-4094-8626-0823432fac0e");
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("subject", data.subject || "Project Inquiry - Signage Group");
      formData.append("message", data.message);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        reset();
        setTimeout(() => setIsSubmitted(false), 6000);
      } else {
        setErrorMessage(result.message || "Failed to submit form. Please try again.");
      }
    } catch {
      setErrorMessage("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact-section"
      className="relative w-full py-28 overflow-hidden bg-[#121417] text-white"
    >
      {/* Background Image with Dark Overlay */}
      <motion.div
        style={{ y: prefersReducedMotion ? "0%" : y }}
        className="absolute inset-0 z-0 h-[125%] -top-[12%]"
      >
        <Image
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=80"
          alt="Signage Group Contact Background"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/85" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="CONTACT SIGNAGE GROUP"
          theme="dark"
          subtitleReact={
            <span>
              Get in touch with our team. We look forward to partnering on your future signage & branding projects!
            </span>
          }
        />

        {/* Two Translucent Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-14">
          {/* Left Panel: OUR OFFICES */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="bg-black/60 backdrop-blur-md border border-white/10 p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-oswald font-bold text-2xl uppercase tracking-wider text-[#F5B82E] mb-8 pb-3 border-b border-white/10">
                HEAD OFFICE & UNITS
              </h3>

              <div className="space-y-6 font-roboto text-sm text-gray-300">
                {/* Head Office */}
                <div className="flex items-start space-x-4">
                  <MapPin className="text-[#F5B82E] flex-shrink-0 mt-1" size={20} />
                  <div>
                    <span className="block font-oswald text-xs uppercase tracking-widest text-white mb-0.5">
                      HEAD OFFICE (NOIDA)
                    </span>
                    A-49, Sector-83, Phase-II, Noida (U.P.), India
                    <span className="block text-gray-400 text-xs mt-0.5">signagenoida@gmail.com</span>
                  </div>
                </div>

                {/* Regd Office */}
                <div className="flex items-start space-x-4">
                  <Phone className="text-[#F5B82E] flex-shrink-0 mt-1" size={20} />
                  <div>
                    <span className="block font-oswald text-xs uppercase tracking-widest text-white mb-0.5">
                      REGD OFFICE (NEW DELHI)
                    </span>
                    B-85, Joshi Colony, I.P. Extension, New Delhi-110092
                    <span className="block text-gray-400 text-xs mt-0.5">Tel: +91-11-22247976 / 22248010</span>
                  </div>
                </div>

                {/* Mfg Unit */}
                <div className="flex items-start space-x-4">
                  <Factory className="text-[#F5B82E] flex-shrink-0 mt-1" size={20} />
                  <div>
                    <span className="block font-oswald text-xs uppercase tracking-widest text-white mb-0.5">
                      MANUFACTURING UNIT (PANTNAGAR)
                    </span>
                    85, Sector-IIDC, IIE, Sidcul, Pantnagar (U.T.), India
                    <span className="block text-gray-400 text-xs mt-0.5">Tel: +91-5944-250417</span>
                  </div>
                </div>

                {/* Website */}
                <div className="flex items-start space-x-4">
                  <Globe className="text-[#F5B82E] flex-shrink-0 mt-1" size={20} />
                  <div>
                    <span className="block font-oswald text-xs uppercase tracking-widest text-white mb-0.5">
                      WEBSITE & PORTAL
                    </span>
                    www.signagegroup.com
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 font-roboto text-xs text-gray-400">
              UKAS Quality Management Program Certified • 3M Commercial Graphics Authorised Converter
            </div>
          </motion.div>

          {/* Right Panel: DROP US A LINE (Form with Web3Forms API) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="bg-black/60 backdrop-blur-md border border-white/10 p-8 sm:p-10"
          >
            <h3 className="font-oswald font-bold text-2xl uppercase tracking-wider text-[#F5B82E] mb-8 pb-3 border-b border-white/10">
              DROP US A LINE
            </h3>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-emerald-500/20 border border-emerald-500 text-emerald-300 rounded flex items-center gap-3 text-sm font-roboto"
              >
                <CheckCircle size={20} className="text-emerald-400 flex-shrink-0" />
                Thank you! Your message has been sent successfully to Signage Group.
              </motion.div>
            )}

            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-rose-500/20 border border-rose-500 text-rose-300 rounded flex items-center gap-3 text-sm font-roboto"
              >
                <AlertCircle size={20} className="text-rose-400 flex-shrink-0" />
                {errorMessage}
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 font-roboto">
              <div>
                <input
                  {...register("name")}
                  type="text"
                  placeholder="NAME *"
                  className="w-full bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#F5B82E] transition-colors"
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="EMAIL *"
                  className="w-full bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#F5B82E] transition-colors"
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <input
                  {...register("subject")}
                  type="text"
                  placeholder="PROJECT SCOPE / SUBJECT"
                  className="w-full bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#F5B82E] transition-colors"
                />
              </div>

              <div>
                <textarea
                  {...register("message")}
                  rows={4}
                  placeholder="PROJECT DETAILS & TIMELINE *"
                  className="w-full bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#F5B82E] transition-colors resize-none"
                />
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
                )}
              </div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#F5B82E] text-black font-oswald text-sm font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? "SUBMITTING TO WEB3FORMS..." : "SEND MESSAGE"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
