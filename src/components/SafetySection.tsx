import React from 'react';
import { motion } from 'framer-motion';

const SafetySection: React.FC = () => {
  return (
    <section id="securite" className="py-12 px-4 safety-pattern">
      <div className="mobile-app-container">
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-[#1F2937]">La sécurité avant tout</h2>
          <p className="text-[#6B7280] max-w-xl mx-auto">
            Chez KIDMOVE, nous mettons la sécurité de vos enfants au cœur de nos préoccupations avec des mesures strictes.
          </p>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-6 md:mb-0 md:pr-6">
              <img 
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Sécurité des enfants" 
                className="rounded-lg shadow-md w-full h-auto"
              />
            </div>
            <div className="md:w-1/2">
              <h3 className="text-xl font-semibold mb-4 text-[#1F2937]">Comment nous garantissons la sécurité</h3>
              <ul className="space-y-4">
                <motion.li 
                  className="flex items-start"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <div className="bg-blue-100 p-2 rounded-full mr-3 mt-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1F2937]">Vérification des chauffeurs</h4>
                    <p className="text-sm text-[#6B7280]">Tous nos chauffeurs subissent une vérification rigoureuse des antécédents et sont formés spécialement.</p>
                  </div>
                </motion.li>
                <motion.li 
                  className="flex items-start"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <div className="bg-blue-100 p-2 rounded-full mr-3 mt-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1F2937]">Véhicules équipés et sécurisés</h4>
                    <p className="text-sm text-[#6B7280]">Tous les véhicules sont équipés de systèmes de géolocalisation et sont régulièrement inspectés.</p>
                  </div>
                </motion.li>
                <motion.li 
                  className="flex items-start"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  <div className="bg-blue-100 p-2 rounded-full mr-3 mt-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1F2937]">Alertes et notifications</h4>
                    <p className="text-sm text-[#6B7280]">Recevez des notifications lors du départ, de l'arrivée et en cas d'imprévu pendant le trajet.</p>
                  </div>
                </motion.li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="bg-white rounded-lg shadow-md p-5">
            <div className="flex items-start">
              <div className="p-2 bg-purple-100 rounded-full mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-[#1F2937]">Intervention rapide</h4>
                <p className="text-sm text-[#6B7280]">Notre équipe de support est disponible 24/7 pour intervenir rapidement en cas de besoin.</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-5">
            <div className="flex items-start">
              <div className="p-2 bg-yellow-100 rounded-full mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-600" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-[#1F2937]">Communauté vérifiée</h4>
                <p className="text-sm text-[#6B7280]">Tous les membres de notre communauté sont identifiés et vérifiés pour garantir la sécurité.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <motion.button 
            className="px-6 py-3 bg-[#007BFF] text-white rounded-full font-medium shadow-md"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 15px rgba(0, 123, 255, 0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            En savoir plus sur notre politique de sécurité
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default SafetySection;
