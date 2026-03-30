import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Eye, Wrench, Cloud, Users } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: <Code size={24} />,
    skills: ['Python', 'HTML', 'CSS', 'JAVASCRIPT']
  },
  {
    title: 'AI & ML',
    icon: <Database size={24} />,
    skills: ['Machine Learning', 'Deep Learning', 'CNN']
  },
  {
    title: 'Computer Vision',
    icon: <Eye size={24} />,
    skills: ['OpenCV', 'Image Processing', 'YOLO']
  },
  {
    title: 'Libraries',
    icon: <Database size={24} />,
    skills: ['TensorFlow', 'Keras', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib']
  },
  {
    title: 'Tools & Platforms',
    icon: <Wrench size={24} />,
    skills: ['GitHub', 'VS Code', 'Jupyter', 'Google Colab', 'Linux']
  },
  {
    title: 'Cloud & Frameworks',
    icon: <Cloud size={24} />,
    skills: ['GCP', 'AWS']
  },
  {
    title: 'Core Skills',
    icon: <Users size={24} />,
    skills: ['Problem Solving', 'Analytical Thinking', 'Teamwork']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="container">
      <h2 className="section-title"><span className="text-glitch" data-text="Core Capabilities" style={{ color: 'var(--primary)' }}>Core Capabilities</span></h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            animate={{ y: [0, -8, 0] }}
            transition={{ delay: index * 0.1, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.15 } }}
            className="glass-card holographic"
            whileHover={{ scale: 1.02, boxShadow: '0 0 25px hsla(277, 100%, 50%, 0.2)' }}
            style={{ padding: '2rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div className="cyber-glow" style={{ padding: '0.5rem', borderRadius: '0.5rem', background: 'hsla(182, 100%, 50%, 0.1)', color: 'var(--primary)' }}>
                {category.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{category.title}</h3>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {category.skills.map((skill, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.1, color: '#fff', borderColor: 'var(--primary)' }}
                  style={{
                    padding: '0.4rem 0.8rem',
                    borderRadius: '0.5rem',
                    background: 'hsla(0, 0%, 100%, 0.05)',
                    fontSize: '0.875rem',
                    color: 'var(--text-dim)',
                    border: '1px solid hsla(0, 0%, 100%, 0.05)',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
