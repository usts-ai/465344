import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mobile-app-container px-4 py-3 flex items-center justify-between">
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="gradient-bg text-white p-2 rounded-full mr-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 6h1m-7-1v1m-6-1H4m8 0h1m-8 8v1m8-1v1m8-1v1M6 15a2 2 0 100-4 2 2 0 000 4zm6 0a2 2 0 100-4 2 2 0 000 4zm6 0a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
          </div>
          <span className="font-bold text-xl text-[#007BFF]">KIDMOVE</span>
        </motion.div>

        <div className="hidden sm:flex items-center space-x-4">
          <a href="#accueil" className="text-[#1F2937] hover:text-[#007BFF] transition-colors">Accueil</a>
          <a href="#caracteristiques" className="text-[#1F2937] hover:text-[#007BFF] transition-colors">Caractéristiques</a>
          <a href="#securite" className="text-[#1F2937] hover:text-[#007BFF] transition-colors">Sécurité</a>
        </div>

        <motion.button
          className="sm:hidden text-[#007BFF]"
          onClick={toggleMenu}
          whileTap={{ scale: 0.9 }}
        >
          {menuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </motion.button>
      </div>

      {menuOpen && (
        <motion.div 
          className="absolute w-full bg-white shadow-lg py-2 sm:hidden"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="mobile-app-container flex flex-col space-y-3 px-4 py-2">
            <a href="#accueil" className="text-[#1F2937] hover:text-[#007BFF] transition-colors py-1" onClick={toggleMenu}>Accueil</a>
            <a href="#caracteristiques" className="text-[#1F2937] hover:text-[#007BFF] transition-colors py-1" onClick={toggleMenu}>Caractéristiques</a>
            <a href="#securite" className="text-[#1F2937] hover:text-[#007BFF] transition-colors py-1" onClick={toggleMenu}>Sécurité</a>
            <a href="#map" className="text-[#1F2937] hover:text-[#007BFF] transition-colors py-1" onClick={toggleMenu}>Carte</a>
            <a href="#avis" className="text-[#1F2937] hover:text-[#007BFF] transition-colors py-1" onClick={toggleMenu}>Avis</a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
