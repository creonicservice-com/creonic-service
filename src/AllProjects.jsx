import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  { key: 'Website Design', name: 'Website Designs', color: 'var(--blue)', glowColor: 'var(--glow-blue)' },
  { key: 'Photo Edit', name: 'Photo Edits', color: 'var(--pink)', glowColor: 'var(--glow-pink)' },
  { key: 'Poster Design', name: 'Poster Designs', color: 'var(--purple)', glowColor: 'var(--glow-purple)' },
  { key: 'Event Invitation', name: 'Event Invitations', color: 'var(--text-heading)', glowColor: 'rgba(71,85,105,0.4)' }
];

const WEB_IMAGES = [
  '/images/web designs/32e764456210dbbd7b1fb81056a7723b260f8efb-2400x2400.avif',
  '/images/web designs/62cc764cf3590be95d75168d2c93eebc343a26a1-2400x2400.avif',
  '/images/web designs/bf905546c9b0afab37c94d7b7cf2c8fd9cf42421-1200x1200.avif',
  '/images/web designs/Archive+blog.avif',
  '/images/web designs/images (1).jpeg',
  '/images/web designs/images.jpeg',
  '/images/web designs/modern-architecture-real-estate-responsive-website-design-template_1266916-26.avif',
  '/images/web designs/original-90265d7bb652b103f84e76decb577ebd.webp',
  '/images/web designs/original-f751ef2ec4eeea44109378c2e3baf063.webp',
  '/images/web designs/still-bb7607c299e9361ec930d574eac2b524.webp'
];

const PHOTO_PAIRS = [
  { before: '/images/photo edits/Lightroom Masking Tutorial🚀If you found this post helpful, please share & save it — it really  (1).heic', after: '/images/photo edits/Lightroom Masking Tutorial🚀If you found this post helpful, please share & save it — it really  (2).heic' },
  { before: '/images/photo edits/Lightroom Masking Tutorial🚀If you found this post helpful, please share & save it — it really  (3).heic', after: '/images/photo edits/Lightroom Masking Tutorial🚀If you found this post helpful, please share & save it — it really  (4).heic' },
  { before: '/images/photo edits/Lightroom Masking Tutorial🚀If you found this post helpful, please share & save it — it really  (5).heic', after: '/images/photo edits/Lightroom Masking Tutorial🚀If you found this post helpful, please share & save it — it really  (6).heic' }
];

const COMPOSITION_IMAGES = [
  '/images/photo edits/A bit of insight into how I use different compositions in my photos to help tell different stori.jpg',
  '/images/photo edits/A bit of insight into how I use different compositions in my photos to help tell different stori (1).jpg',
  '/images/photo edits/A bit of insight into how I use different compositions in my photos to help tell different stori (2).jpg'
];

const BEFORE_AFTER_IMAGES = [
  '/images/photo edits/11wfcs4kryo81.png',
  '/images/photo edits/before-and-after-editing-examples.webp',
  '/images/photo edits/images.jpeg',
  '/images/photo edits/original.webp'
];

const POSTER_IMAGES = [
  '/images/photo edits/2646309d0a38ada8162eac236a547f5c.jpg',
  '/images/photo edits/d376ac80dddcfe51c18853af51557c2d.jpg',
  '/images/photo edits/e28ec3c45ef307574506a38c59c1f904.jpg',
  '/images/photo edits/31aea0452b9955623fe811415d6db795.jpg',
  '/images/photo edits/5a5302e1c90cf0b2e0da85c379e173d9.jpg',
  '/images/photo edits/7c37f3e59dd398907111360dc78d3420.jpg',
  '/images/photo edits/836c04adeb42ee3a59e572811d4e66cf.jpg',
  '/images/photo edits/d7f954391283702a9bd24a4a5a2390c8.jpg',
  '/images/photo edits/e7160bc523d594b487ed1243af7c2731.jpg',
  '/images/photo edits/e83987c06b0322753b93fc640e6b7512.jpg'
];

const INVITATION_IMAGES = [
  // Wedding Invitations
  '/images/event invitations/1d1817eace8b79cc196cbde912e77e1f.jpg',
  '/images/event invitations/3e0d184b5a8a633906b004e23dd6b3d3.jpg',
  '/images/event invitations/7d95983121ebeaf66e3f21e267f89a05.jpg',
  '/images/event invitations/ba6ce35eeb89f79af8cfd0c51df6ca20.jpg',
  // Premium Invitations
  '/images/event invitations/069cba4229e36f07ae9f08d6ed205696.jpg',
  '/images/event invitations/5d1bfb22c9a3b712708132fccf398968.jpg',
  '/images/event invitations/8d35d5c267537d4faeeba9c96a7955d4.jpg',
  '/images/event invitations/d2e3f0416dc5320ba02cc73aba821058.jpg',
  // Banners
  '/images/event invitations/a34383c5edeff81856dd39e812724df6.jpg',
  '/images/event invitations/a34383c5edeff81856dd39e812724df6.jpg'
];

const MOCK_DATA = [
  ...Array.from({ length: 10 }).map((_, i) => ({ id: `web-${i}`, category: 'Website Design', title: `Aesthetic Web interface 0${i+1}`, image: WEB_IMAGES[i] })),
  ...Array.from({ length: 10 }).map((_, i) => ({ 
      id: `photo-${i}`, 
      category: 'Photo Edit', 
      title: i < 3 ? `Lightroom Masking 0${i+1}` : i < 6 ? `Composition Study 0${i-2}` : `Before & After Edit 0${i-5}`, 
      imageBefore: PHOTO_PAIRS[i]?.before, 
      imageAfter: PHOTO_PAIRS[i]?.after,
      image: i >= 3 && i < 6 ? COMPOSITION_IMAGES[i - 3] : i >= 6 ? BEFORE_AFTER_IMAGES[i - 6] : undefined
  })),
  ...Array.from({ length: 10 }).map((_, i) => ({ 
      id: `poster-${i}`, 
      category: 'Poster Design', 
      title: i < 3 ? `Malayalam Typography 0${i+1}` : `Creative Poster 0${i-2}`,
      image: POSTER_IMAGES[i]
  })),
  ...Array.from({ length: 10 }).map((_, i) => ({ 
      id: `invite-${i}`, 
      category: 'Event Invitation', 
      title: i < 4 ? `Wedding Invitation 0${i+1}` : i < 8 ? `Premium Invitation 0${i-3}` : `Banner Design 0${i-7}`,
      image: INVITATION_IMAGES[i]
  }))
];

const AllProjects = ({ onBack }) => {
  const [selectedId, setSelectedId] = useState(null);

  const selectedItem = MOCK_DATA.find(item => item.id === selectedId);
  const selectedCategory = selectedItem ? CATEGORIES.find(c => c.key === selectedItem.category) : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ position: 'relative', background: 'var(--bg-main)', minHeight: '100vh', paddingBottom: '100px' }}
    >
      {/* Navigation Top Bar */}
      <div style={{ position: 'sticky', top: 0, zIndex: 100, background: 'var(--bg-glass-strong)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.6)', padding: '20px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--main-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'white', fontWeight: 800, fontSize: '20px' }}>C</span>
            </div>
            <h2 style={{ fontSize: '24px', letterSpacing: '-0.5px', margin: 0 }}>
              All <span style={{ fontWeight: 400, color: 'var(--text-sub)' }}>Projects</span>
            </h2>
          </div>
          <button onClick={onBack} className="btn-secondary" style={{ padding: '10px 24px' }}>
            ← Back to Home
          </button>
        </div>
      </div>

      <div className="container" style={{ marginTop: '80px' }}>
        
        {CATEGORIES.map(category => {
          const items = MOCK_DATA.filter(item => item.category === category.key);
          return (
            <div key={category.key} style={{ marginBottom: '100px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: category.color, boxShadow: `0 0 20px ${category.glowColor}` }}></div>
                    <h2 style={{ fontSize: '40px' }}>{category.name}</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '24px' }}>
                  {items.map(item => (
                    <motion.div
                      layoutId={`card-container-${item.id}`}
                      onClick={() => setSelectedId(item.id)}
                      key={item.id}
                      className="glass-panel"
                      whileHover={{ y: -8, scale: 1.05 }}
                      style={{ height: '280px', padding: '16px', display: 'flex', flexDirection: 'column', cursor: 'pointer', background: 'rgba(255,255,255,0.4)', borderTop: `2px solid ${category.color}` }}
                    >
                        <motion.div 
                          layoutId={`card-image-${item.id}`} 
                          style={{ width: '100%', flex: 1, borderRadius: '12px', background: `linear-gradient(135deg, ${category.glowColor}, rgba(255,255,255,0.2))`, overflow: 'hidden', position: 'relative', perspective: '1000px' }}
                        >
                           {item.image && (
                             <motion.img 
                               src={item.image} 
                               alt={item.title}
                               whileHover={{ scale: 1.1, rotateX: 5, rotateY: 5 }}
                               transition={{ duration: 0.4 }}
                               style={{ width: '100%', height: '100%', objectFit: 'cover', transformOrigin: 'center' }}
                             />
                           )}
                           {item.imageBefore && item.imageAfter && (
                             <motion.div 
                               whileHover={{ scale: 1.1, rotateX: 5, rotateY: 5 }}
                               transition={{ duration: 0.4 }}
                               style={{ display: 'flex', width: '100%', height: '100%', transformOrigin: 'center' }}
                             >
                                <div style={{ flex: 1, borderRight: '1px solid rgba(255,255,255,0.4)', position: 'relative' }}>
                                    <div style={{ position: 'absolute', top: '8px', left: '8px', background: 'var(--text-heading)', color: 'white', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', zIndex: 10 }}>Masking</div>
                                    <img src={item.imageBefore} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Before" />
                                </div>
                                <div style={{ flex: 1, position: 'relative' }}>
                                    <div style={{ position: 'absolute', top: '8px', right: '8px', background: 'var(--glow-pink)', color: 'white', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', zIndex: 10 }}>Edited</div>
                                    <img src={item.imageAfter} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="After" />
                                </div>
                             </motion.div>
                           )}
                        </motion.div>
                        <div style={{ marginTop: '16px' }}>
                          <motion.h4 layoutId={`card-title-${item.id}`} style={{ fontSize: '16px', color: 'var(--text-heading)', margin: 0 }}>{item.title}</motion.h4>
                          <motion.p layoutId={`card-subtitle-${item.id}`} style={{ fontSize: '13px', color: category.color, margin: 0, marginTop: '4px' }}>{item.category}</motion.p>
                        </div>
                    </motion.div>
                  ))}
                </div>
            </div>
          );
        })}
      </div>

      {/* Pop-up Modal using AnimatePresence */}
      <AnimatePresence>
        {selectedId && selectedItem && selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
              background: 'rgba(245, 247, 255, 0.8)', backdropFilter: 'blur(16px)', 
              zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px'
            }}
            onClick={() => setSelectedId(null)}
          >
             <motion.div
                layoutId={`card-container-${selectedItem.id}`}
                className="glass-panel-strong"
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: '100%', maxWidth: '900px', height: '80vh', display: 'flex', flexDirection: 'column',
                  padding: '32px', background: 'rgba(255,255,255,0.9)', borderTop: `4px solid ${selectedCategory.color}`, overflow: 'hidden'
                }}
             >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                    <div>
                        <motion.h4 layoutId={`card-title-${selectedItem.id}`} style={{ fontSize: '32px', color: 'var(--text-heading)', margin: 0, marginBottom: '8px' }}>
                          {selectedItem.title}
                        </motion.h4>
                        <motion.p layoutId={`card-subtitle-${selectedItem.id}`} style={{ fontSize: '18px', color: selectedCategory.color, margin: 0 }}>
                          {selectedItem.category} Project
                        </motion.p>
                    </div>
                    <button onClick={() => setSelectedId(null)} style={{ background: 'var(--bg-secondary)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', fontSize: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       ✕
                    </button>
                </div>
                
                <motion.div 
                  layoutId={`card-image-${selectedItem.id}`} 
                  style={{ width: '100%', flex: 1, borderRadius: '16px', background: `linear-gradient(135deg, ${selectedCategory.glowColor}, rgba(255,255,255,0.2))`, position: 'relative', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
                >
                    {selectedItem.image && (
                        <motion.img 
                          src={selectedItem.image}
                          alt={selectedItem.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    )}
                    {selectedItem.imageBefore && selectedItem.imageAfter && (
                        <div style={{ display: 'flex', width: '100%', height: '100%' }}>
                            <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: '16px', left: '16px', background: 'var(--text-heading)', color: 'white', padding: '4px 12px', borderRadius: '8px', fontSize: '14px', zIndex: 10, boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>Masking / Original</div>
                                <img src={selectedItem.imageBefore} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Before" />
                            </div>
                            <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: '16px', right: '16px', background: 'var(--glow-pink)', color: 'white', padding: '4px 12px', borderRadius: '8px', fontSize: '14px', zIndex: 10, boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>Final Edit</div>
                                <img src={selectedItem.imageAfter} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="After" />
                            </div>
                        </div>
                    )}
                    {!selectedItem.image && !selectedItem.imageBefore && (
                        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'rgba(255,255,255,0.8)', fontSize: '24px', fontWeight: 600 }}>
                            [3D Render Visual]
                        </div>
                    )}
                </motion.div>
                
                <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
                   <p style={{ flex: 1, fontSize: '16px', lineHeight: 1.6 }}>This is an interactive 3D view of the selected project. In production, this would contain fully loaded iframe wireframes or high-resolution photography tailored precisely to the client's needs.</p>
                   <button className="btn-primary" style={{ padding: '12px 32px' }}>Live Preview</button>
                </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
};

export default AllProjects;
