import React from 'react';
import { motion } from 'framer-motion';

const FloatingIcon = ({ svg, color, delay, href }) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay, type: "spring" }}
      whileHover={{ y: -5, scale: 1.1, rotateX: 10, rotateY: -15 }}
      whileTap={{ scale: 0.95 }}
      className="glass-panel-strong"
      style={{
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#0F172A',
        textDecoration: 'none',
        boxShadow: `0 8px 32px ${color}60, inset 0 2px 10px rgba(255,255,255,0.8)`,
        background: `linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.2))`,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.8)',
        perspective: '1000px',
        transformStyle: 'preserve-3d',
        zIndex: 9999
      }}
    >
      <div style={{ transform: 'translateZ(15px)', display: 'flex', filter: `drop-shadow(0 4px 12px ${color}80)` }}>
        {React.cloneElement(svg, { stroke: '#0F172A' })}
      </div>
    </motion.a>
  );
};

const FloatingSocials = () => {
  return (
    <div style={{ position: 'fixed', bottom: '32px', right: '32px', display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 9999 }}>
      <FloatingIcon 
        delay={0.8}
        color="#E1306C" 
        href="https://instagram.com/creonic_service"
        svg={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>} 
      />
      <FloatingIcon 
        delay={1.0}
        color="#25D366" 
        href="https://wa.me/917025489899"
        svg={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>} 
      />
    </div>
  );
};

export default FloatingSocials;
