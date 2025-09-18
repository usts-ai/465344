import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TestimonialsSection: React.FC = () => {
  // État pour suivre l'index du témoignage actif
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Données mockées pour les témoignages
  const testimonials = [
    {
      id: 1,
      name: 'Sophie Dupont',
      role: 'Parent d\'élève',
      content: 'KIDMOVE a complètement transformé notre routine matinale. Je peux suivre le bus de ma fille en temps réel et je reçois des notifications lorsqu\'elle arrive à l\'école. Je me sens beaucoup plus sereine !',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5
    },
    {
      id: 2,
      name: 'Marc Lefèvre',
      role: 'Parent de deux enfants',
      content: 'Le covoiturage entre parents est une fonctionnalité géniale. J\'ai rencontré d\'autres familles du quartier et nous nous organisons maintenant pour les trajets scolaires. Économique et écologique !',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5
    },
    {
      id: 3,
      name: 'Amina Ndiaye',
      role: 'Maman de 3 enfants',
      content: 'Avec mes trois enfants dans différentes écoles, la logistique était un cauchemar avant KIDMOVE. Maintenant, je peux réserver leurs trajets en quelques clics et suivre chacun d\'eux. Un gain de temps incroyable !',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4
    }
  ];
  
  // Fonction pour naviguer au témoignage suivant
  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };
  
  // Fonction pour naviguer au témoignage précédent
  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="avis" className="py-12 px-4 bg-gray-50">
      <div className="mobile-app-container">
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-[#1F2937]">Ce que disent nos utilisateurs</h2>
          <p className="text-[#6B7280] max-w-xl mx-auto">
            Découvrez les expériences des parents qui utilisent KIDMOVE au quotidien pour le transport scolaire de leurs enfants.
          </p>
        </motion.div>

        <motion.div
          className="relative mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="overflow-hidden">
            <motion.div 
              className="flex"
              initial={false}
              animate={{ x: `-${activeIndex * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="min-w-full px-4"
                >
                  <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                      <div className="shrink-0">
                        <div className="w-20 h-20 rounded-full overflow-hidden">
                          <img 
                            src={testimonial.image} 
                            alt={testimonial.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <blockquote className="text-[#1F2937] mb-4 italic">"{testimonial.content}"</blockquote>
                        <div>
                          <h4 className="font-semibold text-[#1F2937]">{testimonial.name}</h4>
                          <p className="text-sm text-[#6B7280]">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
          
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button 
                key={index} 
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full ${activeIndex === index ? 'bg-[#007BFF]' : 'bg-gray-300'}`}
                aria-label={`Voir témoignage ${index + 1}`}
              />
            ))}
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 left-0 sm:-left-4">
            <motion.button
              className="p-2 bg-white shadow-md rounded-full text-[#1F2937] disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={activeIndex === 0}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </motion.button>
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 right-0 sm:-right-4">
            <motion.button
              className="p-2 bg-white shadow-md rounded-full text-[#1F2937] disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={activeIndex === testimonials.length - 1}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-xl p-6 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="sm:flex-1 mb-6 sm:mb-0 text-center sm:text-left">
            <h3 className="text-xl font-bold mb-2">Prêt à essayer KIDMOVE?</h3>
            <p className="text-white text-opacity-90">Rejoignez les milliers de parents satisfaits et simplifiez vos trajets scolaires dès aujourd'hui.</p>
          </div>
          <motion.button 
            className="px-6 py-3 bg-white text-[#007BFF] rounded-full font-medium shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Télécharger maintenant
          </motion.button>
        </motion.div>

        <motion.div 
          className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="p-4">
            <div className="text-2xl font-bold text-[#007BFF]">5000+</div>
            <p className="text-sm text-[#6B7280]">Utilisateurs actifs</p>
          </div>
          <div className="p-4">
            <div className="text-2xl font-bold text-[#007BFF]">20+</div>
            <p className="text-sm text-[#6B7280]">Villes desservies</p>
          </div>
          <div className="p-4">
            <div className="text-2xl font-bold text-[#007BFF]">98%</div>
            <p className="text-sm text-[#6B7280]">Parents satisfaits</p>
          </div>
          <div className="p-4">
            <div className="text-2xl font-bold text-[#007BFF]">100%</div>
            <p className="text-sm text-[#6B7280]">Trajets sécurisés</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
