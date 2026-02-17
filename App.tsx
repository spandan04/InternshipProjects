import React from 'react';
import Navbar from './components/Navbar';
import LevelSection from './components/LevelSection';
import Footer from './components/Footer';
import { PORTFOLIO_DATA } from './constants';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-bg text-white font-sans selection:bg-neon-blue selection:text-black">
      <Navbar />
      
      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px]" />
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-7xl font-orbitron font-bold tracking-tight mb-6 leading-tight">
              Internship Projects <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-purple-500 to-pink-500">
                Portfolio
              </span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
          >
            <a 
              href="#level-1" 
              className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
            >
              Start Exploring
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
        >
          <ArrowDown size={32} />
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 space-y-12 pb-20">
        {PORTFOLIO_DATA.map((level, index) => (
          <LevelSection key={level.id} level={level} index={index} />
        ))}
      </main>

      <Footer />
    </div>
  );
};

export default App;