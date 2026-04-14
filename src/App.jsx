import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Portfolio from './Portfolio';
import Pricing from './Pricing';
import Contact from './Contact';
import AllProjects from './AllProjects';
import Footer from './Footer';
import FloatingSocials from './FloatingSocials';

function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="app-wrapper" style={{ position: 'relative', overflow: 'hidden' }}>
      <FloatingSocials />
      
      <AnimatePresence mode="wait">
        {currentView === 'home' ? (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
          >
            {/* Background glow orbs */}
            <div className="glow-orb-1" style={{ top: '-10%', left: '-10%' }}></div>
            <div className="glow-orb-2" style={{ top: '40%', right: '-5%' }}></div>
            <div className="glow-orb-1" style={{ bottom: '-10%', left: '20%' }}></div>

            <Navbar />
            <Hero />
            <About />
            <Portfolio onViewAll={() => { window.scrollTo(0,0); setCurrentView('projects'); }} />
            <Pricing />
            <Contact />
            <Footer />
          </motion.div>
        ) : (
          <motion.div key="projects" style={{ width: '100vw' }}>
            <AllProjects onBack={() => { window.scrollTo(0,0); setCurrentView('home'); }} />
          </motion.div>
        )}
      </AnimatePresence>

      <SpeedInsights />
    </div>
  );
}

export default App;
