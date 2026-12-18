import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import TimelineItem from '../components/TimelineItem';
import PortfolioCard from '../components/PortfolioCard';
import { SERVICES, CREATIVE_PROCESS, PORTFOLIO_PROJECTS } from '../data/config';

export default function AboutAndWorkPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero */}
      <section className="px-6 max-w-6xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">About & Work</h1>
          <p className="text-xl text-gray-400">
            "A creative designer turning ideas into meaningful visual experiences."
          </p>
        </motion.div>
      </section>

      {/* My Story */}
      <section className="px-6 max-w-6xl mx-auto mb-20">
        <h2 className="text-3xl font-black text-white mb-12">My Story</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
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
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-96 rounded-lg overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=600&fit=crop"
              alt="Creative Work"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* What I Do */}
      <section className="px-6 max-w-6xl mx-auto mb-20">
        <h2 className="text-3xl font-black text-white mb-12">What I Do</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(service => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </section>

      {/* Creative Process */}
      <section className="px-6 max-w-4xl mx-auto mb-20">
        <h2 className="text-3xl font-black text-white mb-12">My Creative Process</h2>
        {CREATIVE_PROCESS.map((item, idx) => (
          <TimelineItem key={item.step} item={item} index={idx} />
        ))}
      </section>

      {/* Design Philosophy */}
      <section className="px-6 max-w-4xl mx-auto mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-black text-white mb-8">My Design Philosophy</h2>
          <p className="text-2xl font-bold text-amber-400 mb-12">
            "Good design is not only about looking good — it's about communicating the right idea in the right way."
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Creativity', desc: 'Exploring fresh and meaningful visual ideas.' },
              { title: 'Clarity', desc: 'Keeping designs visually clear and easy to understand.' },
              { title: 'Purpose', desc: 'Designing with the audience, message, and objective in mind.' }
            ].map(item => (
              <motion.div
                key={item.title}
                className="p-6 rounded-lg bg-gradient-to-br from-amber-400/5 to-transparent"
                whileHover={{ y: -4 }}
              >
                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Selected Work */}
      <section className="px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-black text-white mb-12">Selected Work</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_PROJECTS.map(project => (
            <PortfolioCard key={project.id} project={project} onClick={() => {}} />
          ))}
        </div>
      </section>
    </div>
  );
}
