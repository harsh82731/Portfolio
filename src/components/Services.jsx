import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiLayout, FiServer, FiCode, FiSmartphone } from 'react-icons/fi';
import Tilt from 'react-parallax-tilt';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      title: "Web Development",
      description: "Building responsive, modern, and scalable web applications tailored to your specific needs.",
      icon: <FiLayout size={40} />
    },
    {
      title: "Frontend Development",
      description: "Creating stunning, highly interactive user interfaces using modern frameworks like React.js and Tailwind.",
      icon: <FiSmartphone size={40} />
    },
    {
      title: "Backend Development",
      description: "Developing robust server-side architecture, APIs, and database structures for scalable performance.",
      icon: <FiServer size={40} />
    },
    {
      title: "Problem Solving & DSA",
      description: "Applying advanced algorithms and data structures to optimize code and solve complex computational problems.",
      icon: <FiCode size={40} />
    }
  ];

  return (
    <section id="services" className="section-padding">
      <div className="container" ref={ref}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          My <span className="gradient-text">Services</span>
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              style={{ display: 'flex' }}
            >
              <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} scale={1.05} transitionSpeed={2000} style={{ width: '100%' }}>
                <div 
                  className="glass-card"
                  style={{ padding: '2.5rem 2rem', textAlign: 'center', height: '100%' }}
                >
                  <div style={{ width: '80px', height: '80px', margin: '0 auto 1.5rem', background: 'var(--bg-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-color)', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
                    {service.icon}
                  </div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', fontWeight: 600 }}>{service.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                    {service.description}
                  </p>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
