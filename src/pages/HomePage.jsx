import { motion } from 'framer-motion';
import { ArrowLeft,ArrowRight } from 'lucide-react';
//import { ArrowLeft, ArrowRight } from "lucide-react";
import ProfileGlow from '../components/ProfileGlow';
import SkillBar from '../components/SkillBar';
import PortfolioCard from '../components/PortfolioCard';
import { PERSONAL_DATA, SKILLS, PORTFOLIO_PROJECTS } from '../data/config';
import { useRef, useState } from "react";

export default function HomePage({ setCurrentPage }) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="min-h-screen pt-10">
      {/* Hero Section */}
     <section className="min-h-[90vh] flex flex-col items-center justify-center pt-12 px-6 relative overflow-hidden">

  {/* Background */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-b from-amber-400/5 to-transparent" />

  {/* Profile Image + Green Glow */}
  <motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.8 }}
    className="mb-8 relative"
  >

    {/* Outer Green Glow */}
    <div
      className="
        absolute
        inset-[-14px]
        rounded-full
        bg-green-400/20
        blur-2xl
      "
    />

    {/* Green Glowing Border */}
    <div
      className="
        absolute
        inset-[-6px]
        rounded-full
        border-2
        border-green-400
        shadow-[0_0_15px_rgba(74,222,128,0.9),0_0_35px_rgba(74,222,128,0.5)]
      "
    />

    {/* Profile */}
    <div className="relative z-10">
      <ProfileGlow />
    </div>

  </motion.div>


  {/* Name + Title */}
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    className="text-center"
  >

    <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight">
      {PERSONAL_DATA.name}
    </h1>

    <p className="text-xl md:text-2xl text-amber-400 font-semibold mb-6">
      {PERSONAL_DATA.title}
    </p>

    <p className="text-lg text-gray-300 mb-10 max-w-lg mx-auto">
      "{PERSONAL_DATA.tagline}"
    </p>

  </motion.div>


  {/* Buttons */}
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, delay: 0.4 }}
    className="flex gap-4 flex-col sm:flex-row"
  >

    <button
     onClick={() => setCurrentPage("About")}
      className="
        px-8 py-3
        bg-gradient-to-r from-amber-400 to-amber-600
        text-black
        font-bold
        rounded-lg
        hover:shadow-lg
        hover:shadow-amber-400/30
        transition
      "
    >
      View Profile
    </button>

    <button
    onClick={() => setCurrentPage("About & Work")}
      className="
        px-8 py-3
        border border-amber-400
        text-amber-400
        font-bold
        rounded-lg
        hover:bg-amber-400/10
        transition
      "
    >
      View My Work
    </button>

  </motion.div>

</section>

      {/* Short About */}
      {/* <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          > */}
            {/* <h2 className="text-3xl md:text-4xl font-black text-white mb-6">About Me</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Sachin Mahadev Kundle is a passionate graphic designer focused on creating clean, engaging, and
              visually meaningful designs. He combines creativity, design principles, and modern tools to transform
              ideas into compelling visual experiences.
            </p> */}
            {/* <button className="text-amber-400 font-semibold hover:gap-2 transition flex items-center gap-1"> */}
              {/* View Profile <ArrowRight size={16} /> */}
            {/* </button> */}
          {/* </motion.div> */}
          {/* <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-96 rounded-lg bg-gradient-to-br from-amber-400/20 to-transparent overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=600&fit=crop"
              alt="Design Work"
              className="w-full h-full object-cover"
            />
          </motion.div> */}
        {/* </div>
      </section> */}

      {/* Featured Work */}
<section className="py-20 px-6 overflow-hidden">
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className="max-w-6xl mx-auto mb-12"
  >
    <h2 className="text-3xl md:text-4xl font-black text-white mb-2">
      Featured Work
    </h2>

    <p className="text-gray-400">
      A selection of creative work designed with purpose and personality.
    </p>
  </motion.div>

  {/* Continuous Carousel */}
  <style>{`
    @keyframes portfolio-marquee {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }
    @media (prefers-reduced-motion: reduce) {
      .portfolio-marquee-track { animation: none !important; }
    }
  `}</style>

  <div className="relative w-full overflow-hidden">
    <div
      className="flex gap-6 w-max portfolio-marquee-track"
      style={{
        animation: `portfolio-marquee ${Math.max(50, PORTFOLIO_PROJECTS.slice(0, 26).length * 3)}s linear infinite`,
        animationPlayState: isPaused ? "paused" : "running",
        willChange: "transform",
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* First set */}
      {PORTFOLIO_PROJECTS.slice(0, 26).map((project) => (
        <div
          key={`first-${project.id}`}
          className="w-[300px] md:w-[360px] lg:w-[400px] flex-shrink-0"
        >
          <PortfolioCard
            project={project}
            onClick={() => {}}
          />
        </div>
      ))}

      {/* Duplicate set for seamless loop */}
      {PORTFOLIO_PROJECTS.slice(0, 26).map((project) => (
        <div
          key={`second-${project.id}`}
          className="w-[300px] md:w-[360px] lg:w-[400px] flex-shrink-0"
        >
          <PortfolioCard
            project={project}
            onClick={() => {}}
          />
        </div>
      ))}
    </div>
  </div>

  {/* View All Work */}
  <div className="max-w-6xl mx-auto mt-10">
    <button
     onClick={() => setCurrentPage("Work")}
      className="text-amber-400 font-semibold hover:gap-2 transition-all flex items-center gap-1"
    >
      View All Work
      <ArrowRight size={16} />
    </button>
  </div>
</section>

      {/* Skills */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-12">Creative Skills</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {SKILLS.map(skill => (
            <SkillBar key={skill.name} name={skill.name} percentage={skill.percentage} />
          ))}
        </div>
      </section>
    </div>
  );
}