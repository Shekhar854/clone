"use client";

import Link from "next/link";
import SignageGroupLogo from "./SignageGroupLogo";
import { ChevronRight } from "lucide-react";
import { BehanceIcon, TwitterIcon, FacebookIcon } from "./SocialIcons";

const signageServices = [
  { name: "Design & Consultancy Services", href: "/what-we-do/design-consultancy-services" },
  { name: "Architectural Signs & Wayfinding", href: "/what-we-do/architectural-signs-wayfinding" },
  { name: "Traffic & Safety Sign Systems", href: "/what-we-do/traffic-safety-sign-systems" },
  { name: "Sports & Event Branding", href: "/what-we-do/sports-events-branding" },
  { name: "P.O.P. & Retail Store Build Outs", href: "/what-we-do/pop-displays-retail-buildouts" },
  { name: "Commercial & Large Format Print", href: "/what-we-do/commercial-graphics-large-format" },
  { name: "Vehicle & Fleet Graphics", href: "/what-we-do/vehicle-fleet-graphics" },
  { name: "Beautification & Public Art", href: "/what-we-do/beautification-public-art-projects" },
  { name: "View All 8 Capabilities Hub", href: "/what-we-do" },
];

const companyPages = [
  { name: "Company Overview", href: "/about" },
  { name: "Group Companies (6 Entities)", href: "/group-companies" },
  { name: "Mission & Purpose", href: "/about#mission" },
  { name: "Vision & Sustainability", href: "/about#vision" },
  { name: "Milestones & Timeline", href: "/about#timeline" },
  { name: "Where We Are: Footprint", href: "/about#footprint" },
  { name: "Executive Team & Advisors", href: "/about#team" },
  { name: "Contact Head Office", href: "/#contact-section" },
];

const tags = [
  { label: "EVENT BRANDING", href: "/what-we-do/sports-events-branding" },
  { label: "WAYFINDING", href: "/what-we-do/architectural-signs-wayfinding" },
  { label: "RETAIL POS", href: "/what-we-do/pop-displays-retail-buildouts" },
  { label: "PUBLIC ART", href: "/what-we-do/beautification-public-art-projects" },
  { label: "FLEET WRAP", href: "/what-we-do/vehicle-fleet-graphics" },
  { label: "LARGE FORMAT PRINT", href: "/what-we-do/commercial-graphics-large-format" },
];

export default function Footer() {
  return (
    <footer className="bg-[#121417] text-gray-400 font-roboto border-t border-white/10 pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16 border-b border-white/10">
          {/* Col 1: Logo & Copyright */}
          <div>
            <Link href="/#hero" aria-label="The Signage Group Home" className="inline-block mb-4">
              <SignageGroupLogo variant="light" />
            </Link>

            <div className="text-xs text-gray-400 space-y-1.5 leading-relaxed mt-2 font-light">
              <p>Visual Communication & Signage Leader.</p>
              <p>© 2026 Signage Group India Pvt. Ltd.</p>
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
                    href={item.href}
                    className="hover:text-[#F5B82E] transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight size={12} className="text-gray-500" />
                    {item.name}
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
                    href={item.href}
                    className="hover:text-[#F5B82E] transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight size={12} className="text-gray-500" />
                    {item.name}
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
                  key={tag.label}
                  href={tag.href}
                  className="px-3 py-1.5 border border-white/20 text-[10px] font-oswald uppercase tracking-wider text-gray-300 hover:border-[#F5B82E] hover:text-[#F5B82E] transition-colors"
                >
                  {tag.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <span className="font-oswald font-bold text-sm tracking-wider uppercase text-white flex items-center gap-1">
               SIGNAGE GROUP
            </span>
            <span className="text-gray-400 text-[11px] uppercase">
              © SIGNAGE GROUP INDIA PVT. LTD. 2026
            </span>
          </div>

          {/* Social icons */}
          <div className="flex items-center space-x-4">
            <Link
              href="/#section-get-connected"
              className="text-gray-400 hover:text-[#F5B82E] transition-colors"
              aria-label="Behance Portfolio"
            >
              <BehanceIcon size={16} />
            </Link>
            <Link
              href="/#section-get-connected"
              className="text-gray-400 hover:text-[#F5B82E] transition-colors"
              aria-label="Twitter"
            >
              <TwitterIcon size={16} />
            </Link>
            <Link
              href="/#section-get-connected"
              className="text-gray-400 hover:text-[#F5B82E] transition-colors"
              aria-label="Facebook"
            >
              <FacebookIcon size={16} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
