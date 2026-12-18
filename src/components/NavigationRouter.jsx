import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import SKLogo from "./SKLogo";
import SearchBar from "./SearchBar";

const navigationLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "About & Work", path: "/about-work" },
  { label: "Work", path: "/work" },
  { label: "Contact", path: "/contact" },
  { label: "Gallery", path: "/gallery" },
];

export default function NavigationRouter({
  mobileMenuOpen,
  setMobileMenuOpen,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const mobileMenuRef = useRef(null);

  const isCurrentPage = (path) => location.pathname === path;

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

  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      className={`fixed top-0 w-full z-40 backdrop-blur-md border-b border-white/5 ${
        location.pathname === "/gallery" ? "bg-black/95" : "bg-black/30"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-white hover:opacity-80 transition"
        >
          <SKLogo className="w-10 h-10" />
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navigationLinks.map(({ label, path }) => (
            <button
              key={path}
              onClick={() => handleNavigation(path)}
              className="text-sm text-gray-300 hover:text-white transition relative group"
            >
              {label}

              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-amber-400"
                initial={{ width: 0 }}
                animate={{
                  width: isCurrentPage(path) ? "100%" : 0,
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
            currentPage={location.pathname}
            setCurrentPage={handleNavigation}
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

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          ref={mobileMenuRef}
          className="md:hidden bg-black/95 backdrop-blur-lg border-b border-white/5"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="flex flex-col gap-4 px-6 py-4">
            {navigationLinks.map(({ label, path }) => (
              <button
                key={path}
                onClick={() => handleNavigation(path)}
                className={`text-sm py-2 text-left ${
                  isCurrentPage(path) ? "text-amber-400" : "text-gray-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
