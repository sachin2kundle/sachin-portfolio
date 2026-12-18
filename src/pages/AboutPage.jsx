import { motion } from 'framer-motion';
import SkillBar from '../components/SkillBar';
import { SKILLS, SOFT_SKILLS, TOOLS } from '../data/config';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero */}
      <section className="px-6 max-w-6xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">About Sachin</h1>
          <p className="text-xl text-gray-400 mb-12">Creative thinking. Meaningful design. Visual impact.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-96 rounded-lg overflow-hidden"
          >
            <img
              src="/images/Cover_img.jpg"
              alt="Sachin"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-white mb-4">About Me</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Sachin Mahadev Kundle is a passionate graphic designer who enjoys transforming ideas into visually
              engaging designs. His approach combines creativity, visual communication, typography, composition, and
              modern design tools to create designs that are both attractive and purposeful.
            </p>
            <p className="text-gray-300 leading-relaxed">
              From branding and social media creatives to posters, promotional materials, and digital graphics, Sachin
              focuses on understanding the purpose behind every project and turning that idea into a strong visual
              identity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 max-w-6xl mx-auto mb-20">
        <h2 className="text-3xl font-black text-white mb-12">Core Skills</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {SKILLS.map(skill => (
            <SkillBar key={skill.name} name={skill.name} percentage={skill.percentage} />
          ))}
        </div>
      </section>

      {/* Soft Skills */}
      <section className="px-6 max-w-6xl mx-auto mb-20">
        <h2 className="text-3xl font-black text-white mb-12">Soft Skills</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOFT_SKILLS.map(skill => (
            <motion.div
              key={skill.name}
              className="p-6 rounded-lg bg-gradient-to-br from-amber-400/10 to-transparent border border-amber-400/20 hover:border-amber-400/40 transition"
              whileHover={{ scale: 1.05, y: -4 }}
            >
              <div className="text-3xl mb-3">{skill.icon}</div>
              <h3 className="text-sm font-bold text-white">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="px-6 max-w-6xl mx-auto mb-20">
        <h2 className="text-3xl font-black text-white mb-12">Tools I Work With</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOOLS.map(tool => (
            <motion.div
              key={tool.name}
              className="p-4 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-amber-400/30 transition"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="font-semibold text-white">{tool.name}</h3>
              <div className="mt-3 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-400 to-amber-500"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tool.percentage}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">{tool.percentage}%</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
