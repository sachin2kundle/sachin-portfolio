import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

export default function SkillBar({ name, percentage }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-sm text-gray-300">{name}</span>
        <motion.span
          className="text-sm text-amber-400 font-bold"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
        >
          {isVisible ? `${percentage}%` : ''}
        </motion.span>
      </div>
      <motion.div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-amber-400 to-amber-500"
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${percentage}%` } : {}}
          transition={{ duration: 1, delay: 0.1 }}
        />
      </motion.div>
    </div>
  );
}
