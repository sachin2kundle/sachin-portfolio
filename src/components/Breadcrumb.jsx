import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, ArrowLeft, Home } from "lucide-react";

const Breadcrumb = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const pathSegments = location.pathname.split("/").filter(Boolean);

  const breadcrumbLabels = {
    "": "Home",
    about: "About",
    "about-work": "About & Work",
    work: "Work",
    contact: "Contact",
    gallery: "Gallery",
  };

  const getBreadcrumbLabel = (segment) => {
    return (
      breadcrumbLabels[segment] ||
      segment.charAt(0).toUpperCase() + segment.slice(1)
    );
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  // Don't show breadcrumb on home page
  if (pathSegments.length === 0 || location.pathname === "/gallery") {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800 sticky top-16 z-40 py-3"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 justify-between">
          {/* Back Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGoBack}
            className="flex items-center gap-2 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back</span>
          </motion.button>

          {/* Breadcrumb Trail */}
          <div className="flex items-center gap-2 text-sm overflow-x-auto">
            {/* Home Link */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/")}
              className="text-gray-400 hover:text-amber-400 transition-colors p-1.5 rounded-lg hover:bg-gray-800/50"
              title="Go to Home"
            >
              <Home size={18} />
            </motion.button>
            {/* Breadcrumb Items */}
            {pathSegments.map((segment, index) => (
              <React.Fragment key={index}>
                <ChevronRight
                  size={16}
                  className="text-gray-600 flex-shrink-0"
                />
                {index === pathSegments.length - 1 ? (
                  <span className="text-white font-medium whitespace-nowrap">
                    {getBreadcrumbLabel(segment)}
                  </span>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      navigate(`/${pathSegments.slice(0, index + 1).join("/")}`)
                    }
                    className="text-gray-400 hover:text-amber-400 transition-colors whitespace-nowrap"
                  >
                    {getBreadcrumbLabel(segment)}
                  </motion.button>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Breadcrumb;
