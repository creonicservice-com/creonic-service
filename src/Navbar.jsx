import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const NavLink = ({ target, children }) => (
  <motion.a
    onClick={(e) => { e.preventDefault(); document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' }); }}
    href={`#${target}`}
    whileHover={{ y: -4, scale: 1.1, rotateX: 15, rotateY: -10, textShadow: "0px 4px 12px rgba(138, 92, 255, 0.4)" }}
    whileTap={{ scale: 0.95 }}
    style={{ 
      fontWeight: 500, 
      color: 'var(--text-heading)', 
      cursor: 'pointer',
      display: 'inline-block',
      perspective: '1000px',
      transformStyle: 'preserve-3d',
      transition: 'color 0.2s'
    }}
  >
    {children}
  </motion.a>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ position: 'fixed', top: '24px', left: 0, width: '100%', zIndex: 1000, display: 'flex', justifyContent: 'center' }}>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          width: '90%',
          maxWidth: '1200px',
          padding: '16px 32px',
          transition: 'all 0.3s ease',
          background: scrolled ? 'rgba(255, 255, 255, 0.7)' : 'rgba(255, 255, 255, 0.3)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: scrolled ? '0 16px 40px rgba(138, 92, 255, 0.15), inset 0 2px 10px rgba(255,255,255,0.7)' : '0 8px 32px rgba(138, 92, 255, 0.1), inset 0 2px 10px rgba(255,255,255,0.4)',
          borderRadius: '100px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Conceptual logo */}
          <div style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: 'var(--main-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <span style={{ color: 'white', fontWeight: 800, fontSize: '20px' }}>C</span>
          </div>
          <h2 style={{ fontSize: '24px', letterSpacing: '-0.5px', margin: 0 }}>
            Creonic <span style={{ fontWeight: 400, color: 'var(--text-sub)' }}>Service</span>
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <NavLink target="about">About</NavLink>
          <NavLink target="portfolio">Works</NavLink>
          <NavLink target="pricing">Pricing</NavLink>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
             Contact Me
          </button>
        </div>
      </div>
    </motion.nav>
    </div>
  );
};

export default Navbar;
