import { motion } from "framer-motion";

export default function ProfileGlow() {
  return (
    <motion.div className="relative w-64 h-64 mx-auto">
      {/* Soft Blue Background Around Photo */}
      <motion.div
        className="absolute -inset-3 rounded-full bg-[#348ceb]/40 blur-xl"
        animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.75, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Stronger Blue Blend Behind Photo */}
      <div className="absolute inset-0 rounded-full bg-[#348ceb]/25 blur-md" />

      {/* Profile Image - fills the circle */}
      <motion.div
        className="absolute inset-4 rounded-full overflow-hidden bg-[#348ceb]"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="/thumbnails/Profile-pic.webp"
          alt="Sachin Mahadev Kundle"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Online Status */}
      <motion.div
        className="absolute right-3 bottom-3 z-20"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 w-5 h-5 rounded-full bg-[#348ceb] blur-md opacity-70" />
        <div className="relative w-4 h-4 rounded-full bg-[#348ceb] border-2 border-gray-950 shadow-lg shadow-[#348ceb]/70" />
      </motion.div>
    </motion.div>
  );
}