import { motion } from 'framer-motion';

export default function TimelineItem({ item, index }) {
  return (
    <motion.div
      className="flex gap-6 mb-8"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <div className="relative">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-sm">
          {item.step}
        </div>
      </div>
      <div className="flex-1 pt-1">
        <h4 className="text-lg font-bold text-white">{item.title}</h4>
        <p className="text-gray-400 text-sm mt-2">{item.description}</p>
      </div>
    </motion.div>
  );
}
