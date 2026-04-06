import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      <div className="container" ref={ref}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          <motion.div 
            className="glass-card"
            style={{ padding: '2.5rem' }}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--accent-color)' }}>My Journey</h3>
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
              I am Harsh Upadhyay, currently pursuing my B.Tech from Lovely Professional University and I am in my 3rd year with a specialization in full-stack development. 
            </p>
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
              I have a profound learning mindset and endless curiosity that drives my technical growth. My focus is on creating web applications that not only look stellar but provide scalable backend robust solutions to real-world problems.
            </p>

            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ minWidth: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-secondary)', marginTop: '8px' }}></div>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', margin: 0 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Continuous Learner:</strong> Actively exploring emerging web technologies and mastering core Data Structures & Algorithms.
                </p>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ minWidth: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-secondary)', marginTop: '8px' }}></div>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', margin: 0 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Problem Solver:</strong> Building intelligent ML-based systems and educational algorithmic tools.
                </p>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ minWidth: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-secondary)', marginTop: '8px' }}></div>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', margin: 0 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Full Stack Exposure:</strong> Hands-on experience developing end-to-end platforms using React, Node.js, HTML/CSS, and PHP.
                </p>
              </li>
            </ul>
            

          </motion.div>

          <motion.div 
            id="education"
            className="glass-card"
            style={{ padding: '2.5rem' }}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: 'var(--accent-color)' }}>Education</h3>
            
            <div style={{ borderLeft: '3px solid var(--accent-secondary)', paddingLeft: '1.5rem', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '-9px', top: '0', width: '15px', height: '15px', borderRadius: '50%', background: 'var(--accent-color)' }}></div>
              <h5 style={{ fontSize: '1.3rem', fontWeight: 600 }}>Lovely Professional University</h5>
              <p style={{ color: 'var(--accent-color)', fontWeight: 500, marginBottom: '0.5rem' }}>B.Tech (Full Stack Specialization)</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>2023 – 2027 (Expected)</p>
            </div>
            
            <div style={{ borderLeft: '3px solid var(--card-border)', paddingLeft: '1.5rem', position: 'relative', marginTop: '2rem' }}>
              <div style={{ position: 'absolute', left: '-9px', top: '0', width: '15px', height: '15px', borderRadius: '50%', background: 'var(--card-border)' }}></div>
              <h5 style={{ fontSize: '1.3rem', fontWeight: 600 }}>John Milton Public School</h5>
              <p style={{ color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '0.5rem' }}>Higher Secondary Education (12th) &bull; 67%</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>2022 &ndash; 2023</p>
            </div>

            <div style={{ borderLeft: '3px solid var(--card-border)', paddingLeft: '1.5rem', position: 'relative', marginTop: '2rem' }}>
              <div style={{ position: 'absolute', left: '-9px', top: '0', width: '15px', height: '15px', borderRadius: '50%', background: 'var(--card-border)' }}></div>
              <h5 style={{ fontSize: '1.3rem', fontWeight: 600 }}>John Milton Public School</h5>
              <p style={{ color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '0.5rem' }}>Secondary Education (10th) &bull; 74%</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>2020 &ndash; 2021</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
