import React from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  return (
    <section id="accueil" className="pt-20 pb-10 px-4 relative overflow-hidden">
      <div className="relative z-10">
        <motion.div
          className="flex flex-col items-center text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.h1 
            className="text-3xl sm:text-4xl font-bold mb-4 text-[#1F2937]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Transport scolaire <span className="text-[#007BFF]">sûr et fiable</span> pour vos enfants
          </motion.h1>
          <motion.p 
            className="text-[#6B7280] mb-6 max-w-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            KIDMOVE vous offre des solutions de transport scolaire sécurisé avec suivi en temps réel et covoiturage entre parents.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <motion.button 
              className="gradient-bg text-white px-6 py-3 rounded-full font-medium shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Télécharger l'app
            </motion.button>
            <motion.button 
              className="bg-white border border-[#007BFF] text-[#007BFF] px-6 py-3 rounded-full font-medium"
              whileHover={{ scale: 1.05, backgroundColor: '#f0f9ff' }}
              whileTap={{ scale: 0.95 }}
            >
              En savoir plus
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="relative mt-10 mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <div className="relative rounded-xl overflow-hidden shadow-2xl mx-auto max-w-xs sm:max-w-sm md:max-w-md">
            <img 
              src="https://images.unsplash.com/photo-1537734796389-e1fc293cf856?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="KIDMOVE application mobile" 
              className="w-full h-auto"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <div className="flex items-center space-x-2">
                <div className="bg-white p-2 rounded-full">
                  <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse"></div>
                </div>
                <p className="text-white font-medium text-sm">Trajet en cours: École Primaire Les Lilas</p>
              </div>
            </div>
          </div>
          
          {/* Animation décorative */}
          <motion.div 
            className="absolute -z-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-70"
            style={{ top: '-20%', left: '10%' }}
            animate={{
              x: [0, 10, 0],
              y: [0, 15, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          ></motion.div>
          
          <motion.div 
            className="absolute -z-10 w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-70"
            style={{ bottom: '-20%', right: '10%' }}
            animate={{
              x: [0, -10, 0],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          ></motion.div>
        </motion.div>
        
        <motion.div 
          className="flex justify-center items-center space-x-4 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <div className="flex items-center bg-white p-2 rounded-lg shadow-md">
            <div className="p-2 bg-green-100 rounded-full mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-sm text-[#1F2937] font-medium">Suivi en temps réel</span>
          </div>
          <div className="flex items-center bg-white p-2 rounded-lg shadow-md">
            <div className="p-2 bg-blue-100 rounded-full mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-sm text-[#1F2937] font-medium">Assistance 24/7</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
