import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiAward, FiCheckCircle, FiExternalLink } from 'react-icons/fi';
import Tilt from 'react-parallax-tilt';

const Certificates = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certificates = [
    {
      title: "Mastering Data Structures & Algorithm",
      issuer: "Board Infinity",
      description: "Demonstrates proficiency in core algorithms, complexity analysis, and utilizing advanced data structures to build highly optimized software.",
      icon: <FiAward size={40} />,
      link: "https://drive.google.com/file/d/1U-ALjzQSCvaXlQaSzxbOh7CEW6SCLHjb/view?usp=sharing"
    },
    {
      title: "Introduction to Hardware and Operating Systems",
      issuer: "IBM",
      description: "Validates foundational knowledge in system architecture, virtualized environments, memory management, and enterprise OS mechanics.",
      icon: <FiAward size={40} />,
      link: "https://drive.google.com/file/d/1rgKqcBmNu70D0WIbgGj_decIP_PxImLv/view?usp=drive_link"
    },
    {
      title: "ChatGPT Prompt Engineering",
      issuer: "Infosys",
      description: "Focuses on advanced AI interaction techniques, context framing, and efficiently integrating LLM-driven automation into modern workflows.",
      icon: <FiAward size={40} />,
      link: "https://drive.google.com/file/d/1HKnAiKO3vrn7Qnm8RhtuqkOATYVA7aqs/view?usp=drive_link"
    }
  ];

  return (
    <section id="certificates" className="section-padding">
      <div className="container" ref={ref}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          My <span className="gradient-text">Certificates</span>
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              style={{ display: 'flex' }}
            >
              <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.03} transitionSpeed={2000} style={{ width: '100%' }}>
                <div 
                  className="glass-card"
                  style={{ padding: '2.5rem 2rem', textAlign: 'center', height: '100%', position: 'relative', display: 'flex', flexDirection: 'column' }}
                >
                  <div style={{ position: 'absolute', top: '15px', right: '15px', color: 'var(--accent-color)' }}>
                    <FiCheckCircle size={24} />
                  </div>
                  <div style={{ width: '80px', height: '80px', margin: '0 auto 1.5rem', background: 'var(--bg-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-color)', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
                    {cert.icon}
                  </div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', fontWeight: 600 }}>{cert.title}</h3>
                  <span style={{ fontSize: '0.9rem', color: 'var(--accent-color)', fontWeight: 600, display: 'block', marginBottom: '1rem' }}>{cert.issuer}</span>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', flex: 1, marginBottom: '2rem' }}>
                    {cert.description}
                  </p>
                  
                  <motion.a 
                    href={cert.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}
                    whileTap={{ scale: 0.95 }}
                    style={{ 
                      padding: '0.8rem 1.8rem', 
                      fontSize: '0.95rem', 
                      fontWeight: 700,
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      gap: '0.5rem', 
                      marginTop: 'auto',
                      alignSelf: 'center',
                      background: 'var(--gradient-text)',
                      color: 'var(--bg-color)',
                      borderRadius: '50px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                    }}
                  >
                    View Certificate <FiExternalLink size={18} />
                  </motion.a>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
