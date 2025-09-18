import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import SafetySection from '../components/SafetySection';
import MapSection from '../components/MapSection';
import TestimonialsSection from '../components/TestimonialsSection';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <motion.div 
      className="mobile-app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      <main className="flex flex-col w-full overflow-x-hidden">
        <HeroSection />
        <FeaturesSection />
        <SafetySection />
        <MapSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </motion.div>
  );
};

export default Home;
