import { Instagram, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import SKLogo from "./SKLogo";
import { PERSONAL_DATA } from "../data/config";

export default function Footer({ currentPage, setCurrentPage }) {
  const pages = ["Home", "About", "About & Work", "Work", "Contact"];

  return (
    <footer className="bg-black border-t border-white/10">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* =========================
              BRAND
          ========================== */}
          <div className="lg:col-span-5">

            <div className="flex items-center gap-4 mb-6">
              <SKLogo className="w-14 h-14" />

              <div>
                <h2 className="text-xl font-black text-white">
                  {PERSONAL_DATA.name}
                </h2>

                <p className="text-amber-400 text-sm font-semibold mt-1">
                  {PERSONAL_DATA.title}
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-7 max-w-md mb-8">
              {PERSONAL_DATA.tagline}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">

              <a
                href={PERSONAL_DATA.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="
                  w-11 h-11
                  rounded-full
                  border border-white/10
                  flex items-center justify-center
                  text-gray-400
                  hover:text-black
                  hover:bg-amber-400
                  hover:border-amber-400
                  transition-all duration-300
                "
              >
                <Instagram size={18} />
              </a>

              <a
                href={PERSONAL_DATA.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="
                  w-11 h-11
                  rounded-full
                  border border-white/10
                  flex items-center justify-center
                  text-gray-400
                  hover:text-black
                  hover:bg-amber-400
                  hover:border-amber-400
                  transition-all duration-300
                "
              >
                <Linkedin size={18} />
              </a>

            </div>

          </div>


          {/* =========================
              NAVIGATION
          ========================== */}
          <div className="lg:col-span-3">

            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">
              Explore
            </h3>

            <div className="grid grid-cols-2 lg:grid-cols-1 gap-y-4">

              {pages.map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className="
                    text-gray-400
                    hover:text-amber-400
                    transition-colors
                    text-sm
                    text-left
                    w-fit
                  "
                >
                  {page}
                </button>
              ))}

            </div>

          </div>


          {/* =========================
              CONTACT / CTA
          ========================== */}
          <div className="lg:col-span-4">

            <p className="text-amber-400 text-sm font-semibold uppercase tracking-wider mb-4">
              Let's Create
            </p>

            <h3 className="text-2xl md:text-3xl font-black text-white leading-tight mb-4">
              Have an idea?
              <br />
              Let's bring it to life.
            </h3>

            <p className="text-gray-400 text-sm leading-6 mb-6">
              Let's work together and turn your ideas into meaningful
              visual experiences.
            </p>

            {/* Contact Button */}
            <button
              onClick={() => setCurrentPage("Contact")}
              className="
                inline-flex
                items-center
                gap-2
                px-5
                py-3
                rounded-lg
                bg-amber-400
                text-black
                font-bold
                text-sm
                hover:bg-amber-300
                transition-all duration-300
              "
            >
              Contact Us.
              <ArrowUpRight size={17} />
            </button>

            {/* Email */}
            {PERSONAL_DATA.email && (
              <a
                href={`mailto:${PERSONAL_DATA.email}`}
                className="
                  flex items-center gap-2
                  mt-5
                  text-gray-400
                  hover:text-white
                  transition
                  text-sm
                "
              >
                <Mail size={16} />
                {PERSONAL_DATA.email}
              </a>
            )}

          </div>

        </div>


        {/* =========================
            BOTTOM
        ========================== */}
        <div className="border-t border-white/10 mt-14 pt-8">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-gray-500 text-xs text-center md:text-left">
              © {new Date().getFullYear()} {PERSONAL_DATA.name}.
              All Rights Reserved.
            </p>

            <p className="text-gray-600 text-xs">
              Designed with creativity & passion.
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}