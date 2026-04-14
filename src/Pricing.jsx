import React from 'react';
import { motion } from 'framer-motion';

const PricingCard = ({ title, price, features, delay, flowDelay, glowColor }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, type: "spring" }}
      style={{ perspective: '1500px', height: '100%' }}
    >
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: flowDelay }}
        whileHover={{ rotateX: 10, rotateY: -10, scale: 1.02, z: 20 }}
        className="glass-panel-strong"
        style={{
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          border: '1px solid rgba(255,255,255,0.8)',
          height: '100%',
          transformStyle: 'preserve-3d',
          transition: 'box-shadow 0.4s ease',
          boxShadow: `0 8px 32px rgba(138, 92, 255, 0.08)`,
        }}
        onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 24px 48px ${glowColor}`}
        onMouseLeave={(e) => e.currentTarget.style.boxShadow = `0 8px 32px rgba(138, 92, 255, 0.08)`}
      >
        {/* Glow ambient background inside card */}
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '120px', height: '120px', background: glowColor, filter: 'blur(40px)', opacity: 0.6, zIndex: 0, pointerEvents: 'none' }}></div>
        
        {/* 3D floating content inside */}
        <div style={{ position: 'relative', zIndex: 1, flex: 1, transform: 'translateZ(30px)', textAlign: 'center' }}>
          <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>{title}</h3>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
            <span style={{ fontSize: '40px', fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '-1px' }}>{price}</span>
            {price !== "Custom" && <span style={{ fontSize: '16px', color: 'var(--text-sub)' }}>/ start</span>}
          </div>
          
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            {features.map((feat, i) => (
              <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '16px' }}>
                <span style={{ color: 'var(--text-heading)', fontSize: '12px' }}>✦</span> {feat}
              </li>
            ))}
          </ul>
        </div>
        
        <div style={{ transform: 'translateZ(40px)', marginTop: '40px' }}>
           <button className="btn-secondary" style={{ width: '100%' }}>
             Select Plan
           </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Pricing = () => {
  return (
    <section id="pricing" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      
      {/* Adding 3D floating geometric shapes in the background of pricing */}
      <motion.div 
         animate={{ rotate: 360, x: [0, 20, 0] }}
         transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
         style={{ position: 'absolute', top: '10%', left: '-5%', width: '300px', height: '300px', background: 'var(--glow-pink)', filter: 'blur(80px)', opacity: 0.5, zIndex: 0 }}
      />
      <motion.div 
         animate={{ rotate: -360, y: [0, -30, 0] }}
         transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
         style={{ position: 'absolute', bottom: '10%', right: '-5%', width: '400px', height: '400px', background: 'var(--glow-blue)', filter: 'blur(100px)', opacity: 0.5, zIndex: 0 }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '48px', marginBottom: '16px' }}>
            Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
            Premium digital services wrapped in tailored packages. Pick a 3D animated plan below to get started. 
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px' }}>
          <div style={{ flex: '1 1 280px', maxWidth: '350px' }}>
            <PricingCard 
              delay={0.1} 
              flowDelay={0}
              title="Websites" 
              price="$999" 
              glowColor="var(--glow-blue)"
              features={['Custom 3D Animations', 'Responsive Glassmorphism', 'Framer & React', 'SEO Optimization']}
            />
          </div>
          <div style={{ flex: '1 1 280px', maxWidth: '350px' }}>
            <PricingCard 
              delay={0.2} 
              flowDelay={1}
              title="Photo Editing" 
              price="$49" 
              glowColor="var(--glow-pink)"
              features={['Professional Retouching', 'Vibrant Color Grading', 'Background Removal', 'High-Res Delivery']}
            />
          </div>
          <div style={{ flex: '1 1 280px', maxWidth: '350px' }}>
            <PricingCard 
              delay={0.3} 
              flowDelay={2}
              title="Poster Design" 
              price="$149" 
              glowColor="var(--glow-purple)"
              features={['Striking Visuals', 'Brand Alignment', 'Print-Ready Files', '2 Concept Revisions']}
            />
          </div>
          <div style={{ flex: '1 1 280px', maxWidth: '350px' }}>
            <PricingCard 
              delay={0.4} 
              flowDelay={3}
              title="Event Invitation" 
              price="$99" 
              glowColor="rgba(255, 77, 141, 0.4)"
              features={['Themed 3D Concepts', 'Digital & Print Formats', 'Custom Typography', 'Fast Turnaround']}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
