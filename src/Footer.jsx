import React from 'react';
import { motion } from 'framer-motion';

const SocialIcon3D = ({ svg, color, delay }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, type: "spring" }}
      whileHover={{ y: -5, scale: 1.1, rotateX: 10, rotateY: 15 }}
      style={{
        width: '48px',
        height: '48px',
        borderRadius: '16px',
        background: `linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        cursor: 'pointer',
        boxShadow: `0 8px 32px ${color}40, inset 0 2px 10px rgba(255,255,255,0.2)`,
        border: '1px solid rgba(255,255,255,0.1)',
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}
    >
      <div style={{ transform: 'translateZ(10px)', display: 'flex' }}>
        {svg}
      </div>
    </motion.div>
  );
};

const FooterLink = ({ onClick, href, children }) => (
  <motion.a 
    href={href}
    onClick={onClick}
    whileHover={{ x: 5, color: '#8A5CFF' }} 
    style={{ 
      color: '#94A3B8', 
      textDecoration: 'none', 
      fontSize: '16px', 
      display: 'inline-block',
      cursor: 'pointer',
      transition: 'color 0.2s ease'
    }}
  >
    {children}
  </motion.a>
);

const Footer = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative', background: '#0F172A', color: '#FFFFFF', overflow: 'hidden' }}>
      
      {/* Decorative Dark Glow */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '80%', height: '300px', background: 'var(--glow-purple)', filter: 'blur(150px)', opacity: 0.15, zIndex: 0, pointerEvents: 'none' }}></div>

      {/* 1. Pre-Footer CTA */}
      <div style={{ padding: '100px 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontSize: '48px', marginBottom: '32px', letterSpacing: '-1px', color: '#FFFFFF' }}
        >
          Let’s build something <span className="text-gradient">amazing</span> together.
        </motion.h2>
        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(138, 92, 255, 0.4)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollTo('contact')}
          className="btn-primary" 
          style={{ padding: '18px 48px', fontSize: '18px', border: 'none', cursor: 'pointer' }}
        >
          Contact Us
        </motion.button>
      </div>

      {/* 2. Gradient Line */}
      <div style={{ width: '100%', height: '3px', background: 'var(--main-gradient)' }}></div>

      {/* 3. Main Footer Body */}
      <div className="container" style={{ paddingTop: '80px', paddingBottom: '40px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px', marginBottom: '80px' }}>
          
          {/* Brand Col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--main-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'white', fontWeight: 800, fontSize: '16px' }}>C</span>
              </div>
              <h2 style={{ fontSize: '24px', letterSpacing: '-0.5px', margin: 0, fontWeight: 700 }}>Creonic</h2>
            </div>
            <p style={{ color: '#94A3B8', fontSize: '16px', fontStyle: 'italic' }}>
              “Design. Develop. Create.”
            </p>
          </div>

          {/* Quick Links Col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <FooterLink onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}); }} href="#">Home</FooterLink>
              <FooterLink onClick={(e) => { e.preventDefault(); scrollTo('about'); }} href="#about">About</FooterLink>
              <FooterLink onClick={(e) => { e.preventDefault(); scrollTo('pricing'); }} href="#pricing">Pricing</FooterLink>
              <FooterLink onClick={(e) => { e.preventDefault(); scrollTo('contact'); }} href="#contact">Contact</FooterLink>
            </div>
          </div>

          {/* Services Col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>Services</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <FooterLink>Web Design</FooterLink>
              <FooterLink>Photo Editing</FooterLink>
              <FooterLink>Posters</FooterLink>
              <FooterLink>Invitations</FooterLink>
            </div>
          </div>

          {/* Contact Col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
             <h4 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>Connect</h4>
             
             <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
               <SocialIcon3D 
                 delay={0.1}
                 color="#25D366" 
                 svg={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>} 
               />
               <a href="tel:+917025489899" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '16px', fontWeight: 500 }}>
                 +91 7025489899
               </a>
             </div>

             <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
               <SocialIcon3D 
                 delay={0.2}
                 color="#E1306C" 
                 svg={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>} 
               />
               <a href="https://instagram.com/creonic_service" target="_blank" rel="noreferrer" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '16px', fontWeight: 500 }}>
                 @creonic_service
               </a>
             </div>
          </div>
        </div>

        {/* Bottom Line Copyright */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '32px', textAlign: 'center' }}>
           <p style={{ color: '#94A3B8', fontSize: '14px', margin: 0 }}>
             © 2026 Creonic. All rights reserved.
           </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
