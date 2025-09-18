import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-[#1F2937] text-white py-12 px-4">
      <motion.div 
        className="mobile-app-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Logo et Slogan */}
        <motion.div variants={itemVariants} className="flex flex-col items-center mb-8">
          <div className="flex items-center mb-4">
            <div className="gradient-bg p-2 rounded-full mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 6h1m-7-1v1m-6-1H4m8 0h1m-8 8v1m8-1v1m8-1v1M6 15a2 2 0 100-4 2 2 0 000 4zm6 0a2 2 0 100-4 2 2 0 000 4zm6 0a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            </div>
            <span className="font-bold text-xl">KIDMOVE</span>
          </div>
          <p className="text-gray-400 text-center max-w-md">
            Transport scolaire sécurisé avec suivi en temps réel pour vos enfants, partout en Afrique.
          </p>
        </motion.div>

        {/* Liens et Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <motion.div variants={itemVariants} className="flex flex-col space-y-2">
            <h4 className="font-semibold text-white mb-3">Application</h4>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Télécharger</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Fonctionnalités</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Tarification</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col space-y-2">
            <h4 className="font-semibold text-white mb-3">Entreprise</h4>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">À propos</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Équipe</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Emplois</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col space-y-2">
            <h4 className="font-semibold text-white mb-3">Ressources</h4>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Tutoriels</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Support</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Partenaires</a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col space-y-2">
            <h4 className="font-semibold text-white mb-3">Légal</h4>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Conditions d'utilisation</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Politique de confidentialité</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Mentions légales</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Cookies</a>
          </motion.div>
        </div>

        {/* Réseaux sociaux et Newsletter */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-center border-t border-gray-700 pt-8">
          <div className="flex space-x-4 mb-4 md:mb-0">
            <motion.a 
              href="#" 
              className="bg-gray-700 p-2 rounded-full hover:bg-[#007BFF] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </motion.a>
            <motion.a 
              href="#" 
              className="bg-gray-700 p-2 rounded-full hover:bg-[#007BFF] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </motion.a>
            <motion.a 
              href="#" 
              className="bg-gray-700 p-2 rounded-full hover:bg-[#007BFF] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </motion.a>
            <motion.a 
              href="#" 
              className="bg-gray-700 p-2 rounded-full hover:bg-[#007BFF] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.54 0c1.356 0 2.46 1.104 2.46 2.472v21.528l-2.58-2.28-1.452-1.344-1.536-1.428.636 2.22h-13.608c-1.356 0-2.46-1.104-2.46-2.472v-16.224c0-1.368 1.104-2.472 2.46-2.472h16.08zm-4.632 15.672c2.652-.084 3.672-1.824 3.672-1.824 0-3.864-1.728-6.996-1.728-6.996-1.728-1.296-3.372-1.26-3.372-1.26l-.168.192c2.04.624 2.988 1.524 2.988 1.524-1.248-.684-2.472-1.02-3.612-1.152-.864-.096-1.692-.072-2.424.024l-.204.024c-.42.036-.72.084-1.104.192-.6.12-1.248.324-1.848.624-.3.12-.48.204-.48.204s.984-.936 3.12-1.56l-.12-.144c0 0-1.644-.036-3.372 1.26 0 0-1.728 3.132-1.728 6.996 0 0 1.008 1.74 3.66 1.824 0 0 .444-.54.804-.996-1.524-.456-2.1-1.416-2.1-1.416l.336.204.048.036.047.027.014.006.047.027c.3.168.6.3.9.408.504.192 1.104.384 1.8.516.9.168 1.956.228 3.108.012.564-.096 1.14-.264 1.74-.516.42-.156.888-.384 1.38-.708 0 0-.6.984-2.172 1.428.36.456.792.972.792.972zm-5.58-5.604c-.684 0-1.224.6-1.224 1.332 0 .732.552 1.332 1.224 1.332.684 0 1.224-.6 1.224-1.332.012-.732-.54-1.332-1.224-1.332zm4.38 0c-.684 0-1.224.6-1.224 1.332 0 .732.552 1.332 1.224 1.332.684 0 1.224-.6 1.224-1.332 0-.732-.54-1.332-1.224-1.332z" />
              </svg>
            </motion.a>
          </div>

          <div className="flex items-center">
            <motion.div className="relative" whileHover={{ scale: 1.02 }}>
              <input 
                type="email" 
                placeholder="Votre email" 
                className="bg-gray-700 px-4 py-2 rounded-l-full text-sm focus:outline-none focus:ring-2 focus:ring-[#007BFF] w-full sm:w-64"
              />
              <button className="bg-[#007BFF] text-white px-4 py-2 rounded-r-full text-sm font-medium absolute right-0 top-0 bottom-0">
                S'abonner
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Copyright et Informations légales */}
        <motion.div 
          variants={itemVariants} 
          className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400"
        >
          <p>© {new Date().getFullYear()} KIDMOVE. Tous droits réservés.</p>
          <p className="mt-2">
            Une application conçue et développée avec ❤️ pour les familles africaines.
          </p>
          <div className="flex justify-center space-x-4 mt-4">
            <select className="bg-gray-700 text-sm p-1 rounded focus:outline-none focus:ring-1 focus:ring-[#007BFF]">
              <option>Français</option>
              <option>English</option>
              <option>العربية</option>
              <option>Português</option>
            </select>
            <select className="bg-gray-700 text-sm p-1 rounded focus:outline-none focus:ring-1 focus:ring-[#007BFF]">
              <option>Afrique de l'Ouest</option>
              <option>Afrique Centrale</option>
              <option>Afrique de l'Est</option>
              <option>Afrique du Nord</option>
            </select>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
