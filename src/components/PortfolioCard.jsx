import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function PortfolioCard({ project, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      className="group cursor-pointer relative overflow-hidden rounded-lg bg-gray-900/50 backdrop-blur"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      {/* No fixed height here — the box now takes whatever height the image's
          own aspect ratio produces at the card's width, so portrait, square,
          and landscape images each keep their real proportions instead of
          being cropped to fit a fixed h-60 box. */}
      <div className="relative overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-auto object-contain block"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
        <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <div className="p-4 relative z-10">
        <span className="text-xs text-amber-400 font-semibold">{project.category}</span>
        <h3 className="text-base font-bold text-white mt-2">{project.title}</h3>
        <p className="text-xs text-gray-400 mt-2">{project.description}</p>
        <motion.div
          className="mt-3 flex items-center gap-2 text-amber-400 text-sm"
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
        >
          {/* View Project <ArrowRight size={14} /> */}
        </motion.div>
      </div>
    </motion.div>
  );
}