import { motion } from 'framer-motion';
import SKLogo from './SKLogo';

export default function PageTransition() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-30 pointer-events-none"
    >
      {/* Blue Light Background with gradient */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="absolute inset-0 bg-gradient-to-b from-blue-500/30 via-blue-400/20 to-blue-600/30 backdrop-blur-sm"
      />

      {/* Animated center content */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {/* SK Logo with scale animation */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.3,
            ease: "easeOut"
          }}
          className="mb-6"
        >
          <SKLogo className="w-24 h-24 text-blue-300" isAnimated={true} />
        </motion.div>

        {/* Text with character animation */}
        <motion.h1
          className="text-5xl md:text-6xl font-black text-white text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{
            duration: 0.6,
            delay: 0.4,
            ease: "easeOut"
          }}
        >
          <span className="bg-gradient-to-r from-blue-300 via-blue-200 to-blue-400 bg-clip-text text-transparent">
            SK
          </span>
        </motion.h1>

        {/* Tagline with fade in */}
        <motion.p
          className="text-lg md:text-xl text-gray-200 text-center max-w-md font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.5
          }}
        >
          Turning Ideas Into Visual Experiences
        </motion.p>

        {/* Animated line under tagline */}
        <motion.div
          className="h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent mt-6"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: '100px', opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.6
          }}
        />
      </motion.div>

      {/* Optional: Floating particles effect */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-300 rounded-full"
            initial={{
              x: window.innerWidth / 2,
              y: window.innerHeight / 2,
              opacity: 0
            }}
            animate={{
              x: window.innerWidth / 2 + (Math.random() - 0.5) * 200,
              y: window.innerHeight / 2 + (Math.random() - 0.5) * 200,
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 1.5,
              delay: 0.3 + i * 0.1,
              ease: "easeOut"
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
