import React from 'react';
import { motion } from 'framer-motion';

const PortfolioItem = ({ delay, title, type, gradient }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ y: -10, scale: 1.02 }}
    className="glass-panel"
    style={{ 
      padding: '24px', 
      cursor: 'pointer',
      transition: 'box-shadow 0.3s ease',
    }}
  >
    <div style={{ 
      width: '100%', 
      height: '240px', 
      borderRadius: '16px', 
      background: gradient,
      marginBottom: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', filter: 'blur(30px)' }}></div>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h3 style={{ fontSize: '22px', marginBottom: '4px' }}>{title}</h3>
        <p style={{ fontSize: '14px', color: 'var(--purple)' }}>{type}</p>
      </div>
      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        ↗
      </div>
    </div>
  </motion.div>
);

const Portfolio = ({ onViewAll }) => {
  const videoRef = React.useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <section 
      id="portfolio" 
      className="section-padding" 
      style={{ position: 'relative' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '48px', marginBottom: '16px' }}>
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
            A curated selection of my latest web design and photo editing work. Click on any project to see the magic behind the scenes.
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, type: "spring" }}
            whileHover={{ y: -10, rotateX: 3, rotateY: -3, scale: 1.02 }}
            style={{ 
              width: '100%',
              borderRadius: '24px',
              transformStyle: 'preserve-3d',
              perspective: '1500px',
              cursor: 'pointer',
              overflow: 'hidden',
              maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
            }}
          >
            <video 
              ref={videoRef}
              src="/videos/creonic .mp4" 
              loop 
              muted 
              playsInline 
              style={{ 
                width: '100%', 
                height: 'auto', 
                display: 'block',
                transform: 'translateZ(30px)',
                filter: 'drop-shadow(0 20px 40px rgba(138, 92, 255, 0.2))'
              }}
            />
          </motion.div>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '64px' }}>
            <button onClick={onViewAll} className="btn-secondary" style={{ padding: '16px 40px', fontSize: '16px' }}>
              View All Projects
            </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
