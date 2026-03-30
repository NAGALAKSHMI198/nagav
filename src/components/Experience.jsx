import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Zap, Cpu, Network } from 'lucide-react';


const internships = [
  {
    company: 'Remark Skill Education',
    title: 'Generative AI & Machine Learning Intern',
    duration: 'Summer Internship',
    highlights: [
      'Worked on a Retail Price Optimization Project using machine learning techniques to analyze product pricing and demand patterns.',
      'Performed data preprocessing, feature analysis, and model development to predict optimal product pricing.',
      'Utilized Python, Pandas, NumPy, and Scikit-learn for data analysis and model implementation.'
    ]
  },
  {
    company: 'Kaashiv Infotech',
    title: 'Machine Learning Intern',
    duration: '2024 (Implicit)',
    highlights: [
      'Gained hands-on experience in Python programming, machine learning, deep learning, and natural language processing.',
      'Applied exploratory data analysis and leveraged key Python/ML libraries (NumPy, Pandas, Scikit-learn, TensorFlow, etc.) for model development.'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="container">
      <h2 className="section-title"><span className="text-glitch" data-text="Professional Journey" style={{ color: 'var(--primary)' }}>Professional Journey</span></h2>

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {internships.map((intern, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ x: 10, borderColor: 'var(--primary)' }}
            className="glass-card holographic"
            style={{ padding: '3rem', marginBottom: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '2.5rem', border: '1px solid hsla(0, 0%, 100%, 0.05)' }}
          >
            <div style={{ flex: '0 0 60px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ padding: '1.25rem', borderRadius: '50%', background: 'hsla(182, 100%, 50%, 0.1)', color: 'var(--primary)', boxShadow: '0 0 20px hsla(182, 100%, 50%, 0.1)' }}>
                <Briefcase size={28} />
              </div>
              {index !== internships.length - 1 && (
                <div style={{ width: '2px', flex: 1, background: 'linear-gradient(to bottom, var(--primary), transparent)', marginTop: '1.5rem', opacity: 0.2 }}></div>
              )}
            </div>
            
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.4rem', letterSpacing: '-0.02em' }}>{intern.title}</h3>
                  <h4 style={{ fontSize: '1.15rem', color: 'var(--primary)', fontWeight: 600, letterSpacing: '0.05em' }}>{intern.company}</h4>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--text-main)', background: 'hsla(0, 0%, 100%, 0.05)', padding: '0.5rem 1rem', borderRadius: '2.5rem', border: '1px solid hsla(0, 0%, 100%, 0.1)', fontWeight: 600 }}>
                  <Calendar size={14} className="text-cyan-400" />
                  <span>{intern.duration}</span>
                </div>
              </div>
              
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {intern.highlights.map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.25rem', color: 'var(--text-dim)', fontSize: '1.05rem', lineHeight: 1.6 }}
                  >
                    <div style={{ marginTop: '0.4rem' }}>
                      {i % 3 === 0 ? <Zap size={18} className="text-cyan-400" style={{ filter: 'drop-shadow(0 0 5px var(--primary))' }} /> :
                       i % 3 === 1 ? <Cpu size={18} className="text-purple-400" style={{ filter: 'drop-shadow(0 0 5px var(--secondary))' }} /> :
                       <Network size={18} className="text-pink-400" style={{ filter: 'drop-shadow(0 0 5px var(--accent))' }} />
                      }
                    </div>

                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
