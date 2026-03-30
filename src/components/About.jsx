import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, GraduationCap, Layers, Briefcase, Cpu } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="container">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="glass-card holographic" 
        style={{ padding: '4rem', display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap', border: '1px solid hsla(182, 100%, 50%, 0.1)' }}
      >
        <div style={{ flex: '1 1 300px', position: 'relative' }}>
          {/* Floating AI Node */}
          <motion.div 
            animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'absolute', top: '-10%', right: '10%', opacity: 0.3 }}
          >
            <Cpu size={40} color="var(--primary)" />
          </motion.div>
          
          <h2 className="text-glitch" data-text="The Visionary Edge" style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#fff', fontWeight: 800 }}>The Visionary Edge</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>
            I am a <span style={{ color: '#fff' }}>B.Tech Artificial Intelligence and Data Science</span> candidate (2022-2026) with a passion for building transformative AI. My work bridges the gap between raw data and actionable intelligence, focusing on Deep Learning, Computer Vision, and Edge AI deployment.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-dim)' }}>
            From detecting Brain Tumors and Deepfakes to developing Edge-AI medicine robots, I thrive on solving complex, real-world problems with high-impact technical solutions.
          </p>
        </div>
        
        <div style={{ flex: '1 1 300px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {[
            { label: 'Academic Standing', value: 'CGPA 8.0', icon: <TrendingUp size={24} className="text-cyan-400" /> },
            { label: 'Graduation Year', value: '2026', icon: <GraduationCap size={24} className="text-purple-400" /> },
            { label: 'Projects Completed', value: '10+', icon: <Layers size={24} className="text-pink-400" /> },
            { label: 'Internships', value: '2+', icon: <Briefcase size={24} className="text-cyan-400" /> }
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.05, borderColor: 'var(--primary)', boxShadow: '0 0 15px hsla(182, 100%, 50%, 0.2)' }}
              className="glass-card holographic" 
              style={{ padding: '1.5rem', textAlign: 'center', border: '1px solid hsla(0, 0%, 100%, 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
            >
              <div style={{ marginBottom: '0.5rem', opacity: 0.8 }}>
                {stat.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', color: 'var(--primary)', fontWeight: 800 }}>{stat.value}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{stat.label}</p>
            </motion.div>
          ))}

        </div>
      </motion.div>
    </section>
  );
};

export default About;
