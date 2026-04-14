import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', position: 'relative' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>
          
          {/* Left Abstract Illustration */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            style={{ position: 'relative', height: '500px' }}
          >
            {/* Visualizing Web + Photo Editing Concept */}
            <div className="glass-panel" style={{ 
              position: 'absolute', top: '10%', left: '0', width: '300px', height: '400px',
              padding: '24px', zIndex: 2
            }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--main-gradient)', marginBottom: '24px' }}></div>
                <div style={{ width: '100%', height: '12px', borderRadius: '4px', background: 'rgba(71,85,105,0.1)', marginBottom: '12px' }}></div>
                <div style={{ width: '80%', height: '12px', borderRadius: '4px', background: 'rgba(71,85,105,0.1)', marginBottom: '40px' }}></div>
                <div style={{ width: '100%', height: '180px', borderRadius: '12px', background: 'var(--bg-main)' }}></div>
            </div>
            
            <motion.div 
              animate={{ y: [-15, 15, -15], rotate: [0, 5, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="glass-panel-strong" 
              style={{ 
                position: 'absolute', bottom: '5%', right: '5%', width: '220px', height: '220px',
                zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
                <div style={{ width: '160px', height: '160px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--pink), var(--purple))', opacity: 0.8, filter: 'blur(20px)' }}></div>
            </motion.div>
          </motion.div>

          {/* Right Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 style={{ fontSize: '48px', marginBottom: '24px' }}>
              Dual Expertise.<br />
              <span className="text-gradient">Single Vision.</span>
            </h2>
            <p style={{ fontSize: '18px', marginBottom: '32px', lineHeight: 1.8 }}>
              As a modern Web Designer and professional Photo Editor, I bridge the gap between structural usability and sheer visual beauty. My approach combines pixel-perfect precision with striking creative flair to build experiences that feel completely alive.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ padding: '12px', borderRadius: '12px', background: 'rgba(138, 92, 255, 0.1)', color: 'var(--purple)' }}>
                   ✨
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Web Design</h3>
                  <p style={{ fontSize: '16px' }}>Clean glassmorphism, responsive layouts, and interactive experiences tailored for your startup.</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ padding: '12px', borderRadius: '12px', background: 'rgba(255, 77, 141, 0.1)', color: 'var(--pink)' }}>
                   🎨
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Photo Editing</h3>
                  <p style={{ fontSize: '16px' }}>Vibrant color grading, retouching, and composite artwork to make your visuals truly pop.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
