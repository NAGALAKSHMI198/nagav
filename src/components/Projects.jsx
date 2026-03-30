import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Cpu, Brain, Shield, ShoppingCart, Activity, Laptop } from 'lucide-react';

const Github = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const projectsData = [
  {
    title: 'Brain Tumor Detection',
    subtitle: 'Deep Learning / CNN',
    description: 'A neural architecture that classifies MRI brain scans into four distinct categories with 98% accuracy, utilizing advanced image preprocessing and custom CNN layers.',
    icon: <Brain size={24} />,
    tags: ['TensorFlow', 'Keras', 'CNN', 'Python'],
    github: 'https://github.com/NAGALAKSHMI198',
    link: '#'
  },
  {
    title: 'Bronchiectasis Prediction',
    subtitle: 'Machine Learning',
    description: 'An early-diagnostic system leveraging longitudinal clinical data to predict bronchiectasis. Implements Random Forest and SVM ensembles for robust classification.',
    icon: <Activity size={24} />,
    tags: ['Scikit-learn', 'Random Forest', 'SVM'],
    github: 'https://github.com/NAGALAKSHMI198',
    link: '#'
  },
  {
    title: 'Deepfake Detection',
    subtitle: 'Deep Learning / CV',
    description: 'Advanced forensic tool that identifies facial manipulation in real-time. Uses spatial feature extraction to detect inconsistencies in pixel-level data.',
    icon: <Shield size={24} />,
    tags: ['Deep Learning', 'Computer Vision', 'Python'],
    github: 'https://github.com/NAGALAKSHMI198',
    link: '#'
  },
  {
    title: 'Retail Price Optimization',
    subtitle: 'Predictive Analytics',
    description: 'Dynamic pricing engine that optimizes product margins by analyzing seasonality and market elasticity using gradient boosting models.',
    icon: <ShoppingCart size={24} />,
    tags: ['XGBoost', 'Pandas', 'Predictive Modeling'],
    github: 'https://github.com/NAGALAKSHMI198',
    link: '#'
  },
  {
    title: 'Edge AI Medicine Robot',
    subtitle: 'Robotics / IoT',
    description: 'Autonomous hospital assistant designed for automated medicine dispensing. Features local AI inference for real-time obstacle avoidance and health monitoring.',
    icon: <Cpu size={24} />,
    tags: ['Edge AI', 'IoT', 'Robotics', 'Raspberry Pi'],
    github: 'https://github.com/NAGALAKSHMI198',
    link: '#'
  },
  {
    title: 'Explainable Arrhythmia Monitoring',
    subtitle: 'Edge AI / ECG',
    description: 'A wearable ECG monitor with explainable AI outputs. Performs real-time Fourier transform based signal processing on ESP32 microcontrollers.',
    icon: <Laptop size={24} />,
    tags: ['Signal Processing', 'ESP32', 'Explainable AI'],
    github: 'https://github.com/NAGALAKSHMI198',
    link: '#'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="container" style={{ padding: '8rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 className="section-title">
          <span className="text-glitch" data-text="Strategic Operations" style={{ color: 'var(--primary)' }}>Strategic Operations</span>
        </h2>
        <p style={{ color: 'var(--text-dim)', maxWidth: '600px', margin: '1rem auto' }}>
          Deploying advanced machine learning architectures to solve critical challenges across healthcare, robotics, and security.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
        {projectsData.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -15, scale: 1.02 }}
            className="glass-card holographic"
            style={{ 
              padding: '2.5rem', 
              display: 'flex', 
              flexDirection: 'column', 
              height: '100%', 
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid hsla(182, 100%, 50%, 0.1)'
            }}
          >
            {/* Background Accent */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', background: 'radial-gradient(circle at top right, hsla(182, 100%, 50%, 0.05), transparent)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', fontSize: '5rem', fontWeight: 900, color: 'rgba(255,255,255,0.03)', pointerEvents: 'none', fontStyle: 'italic' }}>0{index + 1}</div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', position: 'relative', zIndex: 1 }}>
              <div style={{ padding: '0.8rem', borderRadius: '1rem', background: 'hsla(182, 100%, 50%, 0.1)', color: 'var(--primary)', boxShadow: '0 0 15px hsla(182, 100%, 50%, 0.15)' }}>
                {project.icon}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <motion.a 
                  whileHover={{ scale: 1.2, color: 'var(--primary)' }} 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Github size={20} />
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.2, color: 'var(--primary)' }} 
                  href={project.link} 
                  style={{ color: 'var(--text-muted)' }}
                >
                  <ExternalLink size={20} />
                </motion.a>
              </div>
            </div>
            
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', fontWeight: 800, letterSpacing: '0.15rem', textTransform: 'uppercase', opacity: 0.9 }}>{project.subtitle}</span>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, margin: '1rem 0 1.25rem', letterSpacing: '-0.01em', background: 'linear-gradient(to right, #fff, var(--text-dim))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-dim)', fontSize: '1.05rem', marginBottom: '2.5rem', lineHeight: 1.7 }}>{project.description}</p>
            </div>
            
            <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '0.6rem', position: 'relative', zIndex: 1 }}>
              {project.tags.map((tag, i) => (
                <span key={i} style={{ padding: '0.4rem 1rem', borderRadius: '0.5rem', background: 'hsla(0, 0%, 100%, 0.05)', border: '1px solid hsla(0, 0%, 100%, 0.08)', fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, letterSpacing: '0.02em' }}>
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
