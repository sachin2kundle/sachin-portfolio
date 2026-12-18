import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";

import SKLogo from "./SKLogo";
import SearchBar from "./SearchBar";

export default function Navigation({
  currentPage,
  setCurrentPage,
  mobileMenuOpen,
  setMobileMenuOpen,
}) {
  const pages = ["Home", "About", "About & Work", "Work", "Contact", "Gallery"];

  // Reference for mobile menu
  const mobileMenuRef = useRef(null);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileMenuOpen, setMobileMenuOpen]);

  return (
    <motion.header
      className={`fixed top-0 w-full z-40 backdrop-blur-md border-b border-white/5 ${
        currentPage === "Gallery"
          ? "bg-black/95"
          : "bg-black/30"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <button
          onClick={() => setCurrentPage("Home")}
          className="flex items-center gap-2 text-white hover:opacity-80 transition"
        >
          <SKLogo className="w-10 h-10" />
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {pages.map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className="text-sm text-gray-300 hover:text-white transition relative group"
            >
              {page}

              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-amber-400"
                initial={{ width: 0 }}
                animate={{
                  width: currentPage === page ? "100%" : 0,
                }}
                transition={{ duration: 0.3 }}
              />
            </button>
          ))}
        </div>

        {/* Search + Mobile Button */}
        <div className="flex items-center gap-4">

          {/* Search */}
          <SearchBar
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            setMobileMenuOpen={setMobileMenuOpen}
          />

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>
      </nav>

      {/* ==============================
          MOBILE MENU
      =============================== */}
      {mobileMenuOpen && (
        <motion.div
          ref={mobileMenuRef}
          className="
            md:hidden
            bg-black/95
            backdrop-blur-lg
            border-b border-white/5
          "
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="flex flex-col gap-4 px-6 py-4">

            {pages.map((page) => (
              <button
                key={page}
                onClick={() => {
                  setCurrentPage(page);
                  setMobileMenuOpen(false);
                }}
                className={`
                  text-sm
                  py-2
                  text-left
                  ${
                    currentPage === page
                      ? "text-amber-400"
                      : "text-gray-300"
                  }
                `}
              >
                {page}
              </button>
            ))}

          </div>
        </motion.div>
      )}

    </motion.header>
  );
}