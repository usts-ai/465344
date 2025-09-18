import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MapSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'carte' | 'liste'>('carte');
  
  // Données mockées pour les bus en cours de trajet
  const busEnCours = [
    { id: 'BUS001', nom: 'Bus École Primaire Les Lilas', chauffeur: 'Thomas K.', position: 'En route - 3 min', etatTrajet: 'À l\'heure' },
    { id: 'BUS002', nom: 'Bus Collège Saint-Michel', chauffeur: 'Marie L.', position: 'Arrêt - Marché Central', etatTrajet: 'À l\'heure' },
    { id: 'BUS003', nom: 'Bus École Élémentaire Sunshine', chauffeur: 'Jean B.', position: 'En route - 10 min', etatTrajet: 'Retard 5 min' }
  ];

  return (
    <section id="map" className="py-12 px-4">
      <div className="mobile-app-container">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-[#1F2937]">Suivi en temps réel</h2>
          <p className="text-[#6B7280] max-w-xl mx-auto">
            Suivez les trajets de vos enfants et des bus scolaires en temps réel grâce à notre système de géolocalisation avancé.
          </p>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-lg overflow-hidden mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex border-b">
            <button 
              className={`flex-1 py-3 text-center font-medium ${activeTab === 'carte' ? 'text-[#007BFF] border-b-2 border-[#007BFF]' : 'text-[#6B7280]'}`}
              onClick={() => setActiveTab('carte')}
            >
              Carte
            </button>
            <button 
              className={`flex-1 py-3 text-center font-medium ${activeTab === 'liste' ? 'text-[#007BFF] border-b-2 border-[#007BFF]' : 'text-[#6B7280]'}`}
              onClick={() => setActiveTab('liste')}
            >
              Liste des trajets
            </button>
          </div>

          <div className="p-4">
            {activeTab === 'carte' ? (
              <div className="relative">
                <div className="w-full h-64 sm:h-80 bg-gray-200 rounded-lg overflow-hidden relative">
                  <motion.img 
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Carte de suivi" 
                    className="w-full h-full object-cover"
                    initial={{ scale: 1 }}
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 10, repeat: Infinity }}
                  />
                  
                  {/* Points animés représentant les bus */}
                  <motion.div 
                    className="absolute h-4 w-4 bg-blue-600 rounded-full"
                    style={{ top: '30%', left: '40%' }}
                    animate={{
                      scale: [1, 1.2, 1],
                      boxShadow: [
                        '0 0 0 0 rgba(0, 123, 255, 0.7)',
                        '0 0 0 10px rgba(0, 123, 255, 0)',
                        '0 0 0 0 rgba(0, 123, 255, 0)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs font-medium shadow">BUS001</span>
                  </motion.div>
                  
                  <motion.div 
                    className="absolute h-4 w-4 bg-green-500 rounded-full"
                    style={{ top: '60%', left: '70%' }}
                    animate={{
                      scale: [1, 1.2, 1],
                      boxShadow: [
                        '0 0 0 0 rgba(72, 187, 120, 0.7)',
                        '0 0 0 10px rgba(72, 187, 120, 0)',
                        '0 0 0 0 rgba(72, 187, 120, 0)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs font-medium shadow">BUS002</span>
                  </motion.div>
                  
                  <motion.div 
                    className="absolute h-4 w-4 bg-yellow-500 rounded-full"
                    style={{ top: '45%', left: '20%' }}
                    animate={{
                      scale: [1, 1.2, 1],
                      boxShadow: [
                        '0 0 0 0 rgba(237, 137, 54, 0.7)',
                        '0 0 0 10px rgba(237, 137, 54, 0)',
                        '0 0 0 0 rgba(237, 137, 54, 0)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  >
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs font-medium shadow">BUS003</span>
                  </motion.div>
                  
                  {/* Interface de contrôle de la carte */}
                  <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-2 flex flex-col space-y-2">
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#1F2937]" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#1F2937]" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex space-x-2">
                    <div className="flex items-center">
                      <span className="h-3 w-3 bg-blue-600 rounded-full mr-1"></span>
                      <span className="text-xs text-[#6B7280]">À l'heure</span>
                    </div>
                    <div className="flex items-center">
                      <span className="h-3 w-3 bg-yellow-500 rounded-full mr-1"></span>
                      <span className="text-xs text-[#6B7280]">En retard</span>
                    </div>
                    <div className="flex items-center">
                      <span className="h-3 w-3 bg-green-500 rounded-full mr-1"></span>
                      <span className="text-xs text-[#6B7280]">Arrêté</span>
                    </div>
                  </div>
                  <span className="text-xs text-[#6B7280]">Mis à jour il y a 2 min</span>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {busEnCours.map((bus) => (
                  <motion.div 
                    key={bus.id}
                    className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center mr-3
                        ${bus.etatTrajet === 'À l\'heure' ? 'bg-blue-100 text-blue-600' : 'bg-yellow-100 text-yellow-600'}
                      `}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                          <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h4v1a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-2-2A1 1 0 0017 5h-1V4a1 1 0 00-1-1H3z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-sm text-[#1F2937]">{bus.nom}</p>
                        <p className="text-xs text-[#6B7280]">Chauffeur: {bus.chauffeur}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-[#1F2937]">{bus.position}</p>
                      <p className={`text-xs ${bus.etatTrajet === 'À l\'heure' ? 'text-green-600' : 'text-yellow-600'}`}>
                        {bus.etatTrajet}
                      </p>
                    </div>
                  </motion.div>
                ))}
                
                <motion.button 
                  className="w-full py-3 flex items-center justify-center text-[#007BFF] font-medium border border-[#007BFF] rounded-lg mt-3"
                  whileHover={{ backgroundColor: '#f0f9ff' }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                  </svg>
                  Voir tous les trajets
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div 
          className="bg-blue-50 rounded-lg p-4 flex items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="p-3 bg-blue-100 rounded-full mr-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="font-medium mb-1 text-[#1F2937]">Le saviez-vous?</h4>
            <p className="text-sm text-[#6B7280]">Les parents reçoivent des notifications automatiques lorsqu'un enfant monte ou descend du bus.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MapSection;
