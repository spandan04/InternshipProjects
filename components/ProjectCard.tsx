import React from 'react';
import { ExternalLink, FileCode, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  accentColor: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, accentColor }) => {
  const isPlaceholder = project.link === '#';

  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative bg-dark-card border border-dark-border rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-t from-dark-card to-transparent opacity-60 z-10`} />
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow relative z-20">
        <h3 className="text-xl font-orbitron font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">
          {project.description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, idx) => (
            <span 
              key={idx} 
              className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-white/5 text-gray-300 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Button */}
        {isPlaceholder ? (
           <div className={`
            mt-auto flex items-center justify-center gap-2 w-full py-3 rounded-lg font-medium text-sm
            bg-white/5 text-gray-500 cursor-not-allowed
          `}>
             <FileCode size={16} />
             <span>Coming Soon</span>
           </div>
        ) : (
          <a
            href={project.link}
            target={project.isExternal ? "_blank" : "_self"}
            rel="noopener noreferrer"
            className={`
              mt-auto flex items-center justify-center gap-2 w-full py-3 rounded-lg font-medium text-sm
              bg-gradient-to-r ${accentColor} text-white opacity-90 hover:opacity-100
              transform transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,0,0,0.3)]
            `}
          >
            {project.isExternal ? <ExternalLink size={16} /> : <FileCode size={16} />}
            <span>Open Project</span>
            <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </a>
        )}
      </div>
      
      {/* Decorative Glow */}
      <div className={`absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-r ${accentColor} rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity`} />
    </motion.div>
  );
};

export default ProjectCard;