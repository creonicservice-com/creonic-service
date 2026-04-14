import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    project: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    const googleFormData = new FormData();
    googleFormData.append('entry.1828160986', formData.name);
    googleFormData.append('entry.196726507', formData.email);
    googleFormData.append('entry.1692027043', formData.phone);
    googleFormData.append('entry.1992743429', formData.project);

    try {
      await fetch('https://docs.google.com/forms/u/0/d/e/1FAIpQLSe6-xCjgNhkffp63EfFPs9RX1vuxY-sigIxQLFQPaWHkPFPNA/formResponse', {
        method: 'POST',
        mode: 'no-cors',
        body: googleFormData
      });
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', project: '' });
      // The popup will stay until the user closes it manually
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  return (
    <>
      <section id="contact" className="section-padding" style={{ position: 'relative', marginTop: '40px', paddingBottom: '160px' }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="glass-panel-strong"
            style={{ 
              maxWidth: '800px', 
              margin: '0 auto', 
              padding: '64px', 
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Decorative element inside card */}
            <div style={{ 
              position: 'absolute', top: '-100px', right: '-100px', 
              width: '300px', height: '300px', borderRadius: '50%', 
              background: 'var(--glow-pink)', filter: 'blur(60px)', zIndex: 0 
            }}></div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 style={{ fontSize: '48px', marginBottom: '16px' }}>
                Ready to <span className="text-gradient">Defy Gravity?</span>
              </h2>
              <p style={{ fontSize: '18px', marginBottom: '40px', maxWidth: '500px', margin: '0 auto 40px' }}>
                Let's elevate your startup's visual identity. Reach out to discuss your next web design or photo editing project.
              </p>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '500px', margin: '0 auto' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Name" 
                    required
                    style={{ 
                      flex: 1, padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(138, 92, 255, 0.2)', 
                      background: 'rgba(255,255,255,0.6)', outline: 'none', fontSize: '16px', fontFamily: 'inherit'
                    }} 
                  />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email" 
                    required
                    style={{ 
                      flex: 1, padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(138, 92, 255, 0.2)', 
                      background: 'rgba(255,255,255,0.6)', outline: 'none', fontSize: '16px', fontFamily: 'inherit'
                    }} 
                  />
                </div>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number" 
                  style={{ 
                    width: '100%', padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(138, 92, 255, 0.2)', 
                    background: 'rgba(255,255,255,0.6)', outline: 'none', fontSize: '16px', fontFamily: 'inherit'
                  }} 
                />
                <textarea 
                  name="project"
                  value={formData.project}
                  onChange={handleChange}
                  placeholder="Tell me about your project..." 
                  rows="4"
                  required
                  style={{ 
                    width: '100%', padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(138, 92, 255, 0.2)', 
                    background: 'rgba(255,255,255,0.6)', outline: 'none', fontSize: '16px', fontFamily: 'inherit', resize: 'none'
                  }} 
                ></textarea>
                <button 
                  type="submit" 
                  className="btn-primary" 
                  disabled={status === 'submitting'}
                  style={{ 
                    padding: '18px', 
                    fontSize: '16px', 
                    marginTop: '10px',
                    opacity: status === 'submitting' ? 0.7 : 1,
                    cursor: status === 'submitting' ? 'not-allowed' : 'pointer'
                  }}
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
                
                {status === 'error' && (
                  <p style={{ color: '#f44336', marginTop: '10px' }}>There was an error sending your message. Please try again.</p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Confirmation Popup */}
      <AnimatePresence>
        {status === 'success' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(8px)',
              zIndex: 9999
            }}
            onClick={() => setStatus('')}
          >
            <motion.div 
              initial={{ scale: 0.8, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 30, opacity: 0 }}
              className="glass-panel-strong"
              style={{
                width: '90%',
                maxWidth: '450px',
                padding: '40px',
                textAlign: 'center',
                position: 'relative'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{
                width: '70px', height: '70px', borderRadius: '50%', 
                background: 'linear-gradient(135deg, var(--glow-pink) 0%, var(--glow-purple) 100%)', 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 24px', color: '#fff', fontSize: '32px',
                boxShadow: '0 10px 20px rgba(138, 92, 255, 0.3)'
              }}>
                ✓
              </div>
              <h3 style={{ fontSize: '32px', marginBottom: '16px' }}>Message Sent!</h3>
              <p style={{ fontSize: '18px', marginBottom: '32px', opacity: 0.8 }}>
                Thank you for reaching out. We will get back to you shortly as we review your project details.
              </p>
              <button 
                onClick={() => setStatus('')}
                className="btn-primary"
                style={{ padding: '16px 36px', fontSize: '16px', width: '100%' }}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Contact;
