import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';
import { Typewriter } from 'react-simple-typewriter';

const Hero = () => {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', paddingTop: '80px' }}>
      {/* Background animated blobs */}
      <div 
        className="animate-blob" 
        style={{ position: 'absolute', top: '10%', left: '10%', width: '300px', height: '300px', background: 'var(--accent-color)', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.2, zIndex: -1 }} 
      />
      <div 
        className="animate-blob animation-delay-2000" 
        style={{ position: 'absolute', top: '30%', right: '10%', width: '400px', height: '400px', background: 'var(--accent-secondary)', borderRadius: '50%', filter: 'blur(100px)', opacity: 0.2, zIndex: -1 }} 
      />
      
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%' }}>
        
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '2rem' }}
        >
          <div style={{ 
            width: '260px', height: '320px', borderRadius: '30px', padding: '5px', background: 'var(--gradient-text)', 
            boxShadow: 'var(--glass-shadow)' 
          }}>
            <div style={{ 
              width: '100%', height: '100%', borderRadius: '25px', background: 'var(--bg-color)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <img 
                src="/harsh.png" 
                alt="Harsh Upadhyay"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1rem' }}
        >
          Hi, I'm <span className="gradient-text">Harsh Upadhyay</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '1.5rem', minHeight: '40px' }}
        >
          <Typewriter
            words={['Full Stack Developer', 'Problem Solver', 'Tech Enthusiast']}
            loop={0}
            cursor
            cursorStyle='_'
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}
        >
          I am a passionate 3rd-year B.Tech student with a strong drive to build scalable web applications and explore modern technologies to solve real-world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <a 
            href="#projects" 
            className="btn-primary"
            style={{ 
              background: 'var(--gradient-text)', color: '#fff', padding: '0.8rem 2rem', borderRadius: '30px', 
              fontWeight: 600, transition: 'transform 0.2s', display: 'inline-block' 
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            View Projects
          </a>
          <a 
            href="#contact" 
            className="btn-secondary"
            style={{ 
              background: 'transparent', color: 'var(--text-primary)', border: '2px solid var(--text-primary)', padding: '0.8rem 2rem', borderRadius: '30px', 
              fontWeight: 600, transition: 'all 0.2s', display: 'inline-block' 
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'var(--text-primary)'; e.currentTarget.style.color = 'var(--bg-color)'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-primary)'; }}
          >
            Contact Me
          </a>
          <a 
            href="/harshCV.pdf" 
            download
            className="btn-download"
            style={{ 
              background: 'var(--bg-color)', color: 'var(--text-primary)', border: '2px solid var(--card-border)', padding: '0.8rem 2rem', borderRadius: '30px', 
              fontWeight: 600, transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '0.5rem'
            }}
            onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--accent-color)'; e.currentTarget.style.color = 'var(--accent-color)'; }}
            onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--card-border)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
          >
            <FiDownload size={18} /> Download CV
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
