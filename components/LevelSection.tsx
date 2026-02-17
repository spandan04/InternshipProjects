import React from 'react';
import { motion } from 'framer-motion';
import { LevelData } from '../types';
import ProjectCard from './ProjectCard';

interface LevelSectionProps {
  level: LevelData;
  index: number;
}

const LevelSection: React.FC<LevelSectionProps> = ({ level, index }) => {
  return (
    <section id={level.id} className="py-20 px-6 relative">
      {/* Section Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-dark-border to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-4 inline-block">
            {level.title}
          </h2>
          <div className={`h-1 w-24 mx-auto bg-gradient-to-r ${level.color} rounded-full mb-4`} />
          <p className="text-gray-400 max-w-2xl mx-auto font-light text-lg">
            {level.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {level.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="h-full"
            >
              <ProjectCard project={project} accentColor={level.color} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LevelSection;