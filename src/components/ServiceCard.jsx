import { motion } from 'framer-motion';

export default function ServiceCard({ service }) {
  return (
    <motion.div
      className="p-6 rounded-xl bg-gradient-to-br from-amber-400/10 to-transparent border border-amber-400/20 hover:border-amber-400/40 transition"
      whileHover={{ scale: 1.02, y: -4 }}
    >
      <div className="text-3xl mb-3">✨</div>
      <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
      <p className="text-sm text-gray-400">{service.description}</p>
    </motion.div>
  );
}
