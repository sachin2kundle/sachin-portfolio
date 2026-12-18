import { motion, AnimatePresence } from 'framer-motion';
import PortfolioCard from '../components/PortfolioCard';
import { PORTFOLIO_PROJECTS } from '../data/config';

export default function WorkPage({
  setSelectedProject,
  setShowProjectModal,
}) {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="px-6 max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            My Work
          </h1>

          <p className="text-xl text-gray-400">
            "A collection of ideas transformed into visual experiences."
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence>
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.3,
                  delay: idx * 0.05,
                }}
              >
                <PortfolioCard
                  project={project}
                  onClick={() => {
                    setSelectedProject(project);
                    setShowProjectModal(true);
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}