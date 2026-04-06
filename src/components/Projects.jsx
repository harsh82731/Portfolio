import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiGithub } from 'react-icons/fi';
import Tilt from 'react-parallax-tilt';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Crop Recommendation System",
      date: "July 2025",
      description: "An ML-based system using agricultural data (NPK, rainfall, humidity, temperature, pH) to recommend optimal crops. Achieved 85% accuracy, improved performance by 30%, and reduced prediction error by 25%.",
      tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "C++", "DSA", "Flask"],
      links: { github: "http://github.com/harsh82731" }
    },
    {
      title: "Reverse Linked List tool",
      date: "June 2025",
      description: "An interactive educational tool demonstrating linked list reversal logic through visual explanation of pointer manipulation.",
      tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "C++", "DSA"],
      links: { github: "http://github.com/harsh82731" }
    },
    {
      title: "Farmer's Portal",
      date: "May 2025",
      description: "A comprehensive platform for farmers to list and sell produce directly. Includes a real-time bidding system and intuitive dashboards to improve transparency and efficiency.",
      tech: ["HTML", "CSS", "Tailwind CSS", "PHP"],
      links: { github: "http://github.com/harsh82731" }
    }
  ];

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div className="container" ref={ref}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              style={{ display: 'flex' }}
            >
              <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} transitionSpeed={2500} style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>{project.title}</h3>
                      <span style={{ fontSize: '0.85rem', color: 'var(--accent-color)', fontWeight: 600 }}>{project.date}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <a href={project.links.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', zIndex: 10 }} onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                        <FiGithub size={22} />
                      </a>
                    </div>
                  </div>
                  
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', flex: 1, fontSize: '1rem', lineHeight: 1.7 }}>
                    {project.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
                    {project.tech.map((tech, i) => (
                      <span key={i} style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem', background: 'var(--bg-color)', borderRadius: '20px', color: 'var(--accent-secondary)', fontWeight: 500, border: '1px solid var(--card-border)' }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
