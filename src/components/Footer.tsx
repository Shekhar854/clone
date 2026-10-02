"use client";

import Link from "next/link";
import SignageGroupLogo from "./SignageGroupLogo";
import { ChevronRight, Heart } from "lucide-react";
import { BehanceIcon, TwitterIcon, FacebookIcon } from "./SocialIcons";

const signageServices = [
  "Wayfinding & Hi-Level Signs",
  "Sports & Event Branding",
  "Retail & POS Solutions",
  "OOH Outdoor Advertising",
  "Fleet Wrap Graphics",
  "Large Format UV Printing",
  "Operation & Maintenance",
  "3M Commercial Graphics",
];

const companyPages = [
  "Company Overview",
  "Define & Design Process",
  "Translate & Produce",
  "Install & Monitor",
  "Accreditations & Quality",
  "Major Event Clientele",
  "Infrastructure & Units",
  "Contact Head Office",
];

const tags = [
  "EVENT BRANDING",
  "WAYFINDING",
  "RETAIL POS",
  "OOH MEDIA",
  "FLEET WRAP",
  "LARGE FORMAT PRINT",
];

export default function Footer() {
  return (
    <footer className="bg-[#121417] text-gray-400 font-roboto border-t border-white/10 pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16 border-b border-white/10">
          {/* Col 1: Logo & Copyright */}
          <div>
            <Link href="#hero" className="inline-block mb-4">
              <SignageGroupLogo variant="light" />
            </Link>

            <div className="text-xs text-gray-400 space-y-1.5 leading-relaxed mt-2 font-light">
              <p>Visual Communication & Signage Leader.</p>
              <p>© 2024 Signage Group India Pvt. Ltd.</p>
              <p>All rights reserved.</p>
            </div>
          </div>

          {/* Col 2: OUR SOLUTIONS */}
          <div>
            <h4 className="font-oswald font-bold text-sm uppercase tracking-widest text-white mb-5">
              OUR SOLUTIONS
            </h4>
            <ul className="space-y-2 text-xs">
              {signageServices.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href="#"
                    className="hover:text-[#F5B82E] transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight size={12} className="text-gray-500" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: COMPANY */}
          <div>
            <h4 className="font-oswald font-bold text-sm uppercase tracking-widest text-white mb-5">
              COMPANY & PROCESS
            </h4>
            <ul className="space-y-2 text-xs">
              {companyPages.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href="#"
                    className="hover:text-[#F5B82E] transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight size={12} className="text-gray-500" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: TAGS */}
          <div>
            <h4 className="font-oswald font-bold text-sm uppercase tracking-widest text-white mb-5">
              CAPABILITIES
            </h4>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Link
                  key={tag}
                  href="#"
                  className="px-3 py-1.5 border border-white/20 text-[10px] font-oswald uppercase tracking-wider text-gray-300 hover:border-[#F5B82E] hover:text-[#F5B82E] transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <span className="font-oswald font-bold text-sm tracking-wider uppercase text-white flex items-center gap-1">
              WE <Heart size={14} className="fill-[#F5B82E] text-[#F5B82E]" /> SIGNAGE GROUP
            </span>
            <span className="text-gray-500 text-[11px] uppercase">
              © SIGNAGE GROUP INDIA PVT. LTD. 2024
            </span>
          </div>

          {/* Social icons */}
          <div className="flex items-center space-x-4">
            <a
              href="#"
              className="text-gray-400 hover:text-[#F5B82E] transition-colors"
              aria-label="Behance"
            >
              <BehanceIcon size={16} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#F5B82E] transition-colors"
              aria-label="Twitter"
            >
              <TwitterIcon size={16} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#F5B82E] transition-colors"
              aria-label="Facebook"
            >
              <FacebookIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
