import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="section-padding" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '160px' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>
        
        {/* Left Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{ 
              display: 'inline-block', padding: '8px 16px', borderRadius: '100px', 
              background: 'rgba(255, 255, 255, 0.7)', border: '1px solid white', 
              boxShadow: '0 4px 12px rgba(138, 92, 255, 0.1)', marginBottom: '24px'
            }}
          >
            <span className="text-gradient" style={{ fontWeight: 600, fontSize: '14px' }}>✨ Web Design & Photo Editing</span>
          </motion.div>
          
          <h1 style={{ fontSize: '64px', lineHeight: 1.1, marginBottom: '24px' }}>
            Elevate Your Vision <br />
            Beyond Ordinary <br />
            <span className="text-gradient">Limits.</span>
          </h1>
          
          <p style={{ fontSize: '18px', marginBottom: '40px', maxWidth: '480px', lineHeight: 1.6 }}>
            I craft breathtaking, fully responsive websites and offer premium photo editing to make your startup stand out. Clean, modern, and built to convert.
          </p>
          
          <div style={{ display: 'flex', gap: '20px' }}>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary" 
              style={{ padding: '16px 32px', fontSize: '16px' }}
            >
              Defy Gravity: Get Started
            </button>
            <button 
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary" 
              style={{ padding: '16px 32px', fontSize: '16px' }}
            >
              View Works
            </button>
          </div>
        </motion.div>

        {/* Right 3D Isometric Elements */}
        <motion.div 
          className="isometric-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ position: 'relative', height: '600px' }}
        >
          {/* Floating Card 1: Web Interface */}
          <motion.div
            className="glass-panel-strong"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: 'absolute',
              top: '10%',
              left: '10%',
              width: '320px',
              height: '420px',
              transform: 'rotateX(20deg) rotateY(-20deg) rotateZ(5deg)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              zIndex: 3
            }}
          >
            <div style={{ width: '100%', height: '160px', borderRadius: '16px', background: 'rgba(255,77,141,0.1)' }}></div>
            <div style={{ width: '80%', height: '24px', borderRadius: '8px', background: 'rgba(71,85,105,0.1)' }}></div>
            <div style={{ width: '60%', height: '24px', borderRadius: '8px', background: 'rgba(71,85,105,0.1)' }}></div>
            <div style={{ width: '100%', flex: 1, borderRadius: '16px', background: 'rgba(77,155,255,0.1)' }}></div>
          </motion.div>

          {/* Floating Card 2: Photo Element */}
          <motion.div
            className="glass-panel"
            animate={{ y: [0, 25, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            style={{
              position: 'absolute',
              bottom: '5%',
              right: '5%',
              width: '240px',
              height: '300px',
              transform: 'rotateX(15deg) rotateY(-15deg) rotateZ(-5deg)',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              zIndex: 2,
              background: 'rgba(255, 255, 255, 0.4)'
            }}
          >
            <div style={{ width: '100%', height: '100%', borderRadius: '12px', background: 'linear-gradient(135deg, rgba(138,92,255,0.15), rgba(77,155,255,0.2))' }}></div>
          </motion.div>
          
          {/* Small floating sphere */}
          <motion.div
            animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            style={{
              position: 'absolute',
              top: '5%',
              right: '25%',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'var(--main-gradient)',
              boxShadow: '0 12px 32px var(--glow-pink)',
              zIndex: 1
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
