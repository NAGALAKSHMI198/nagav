import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle, ExternalLink, Trophy, ShieldCheck, FileText, Terminal, Code2, Cpu } from 'lucide-react';


const educationData = [
  {
    institution: 'Dhanalakshmi Srinivasan Engineering College, Perambalur',
    degree: 'Bachelor of Technology in Artificial Intelligence and Data Science',
    year: '2022-2026',
    score: 'CGPA: 8.6'
  },
  {
    institution: 'Aurobindo International School (CBSE),Trichy',
    degree: 'Higher Secondary (HSC)',
    year: '2022',
    score: 'Score: '76'
  },
];

const achievements = [
  'Secured Second Place for a paper on "Virtual Assistant" at NEXUS-2k24, Kongu Engineering College, Erode.',
  'Presented "AI Scribe for Visually Impaired People" at the National Technical Symposium, Anna University Regional Campus, Madurai.',
  'CodeVedya’25 - Participated in this national-level hackathon, organized by Club Garuda (Manipal University Jaipur) and Codecrafters (IIT Madras BS), where I contributed to innovative AI-driven solutions.'
];

const certifications = [
  { title: 'Python Developer Certification - SoloLearn', icon: <Code2 size={16} className="text-primary" /> },
  { title: 'Python for Data Science Certification', icon: <Terminal size={16} className="text-secondary" /> },
  { title: 'Data Analytics & Visualization Job Simulation - Accenture', icon: <FileText size={16} className="text-cyan-400" /> },
  { title: 'Data Science Job Simulation - BCG X', icon: <ShieldCheck size={16} className="text-purple-400" /> },
  { title: 'Deep Learning Workshop - IIT Madras', icon: <Cpu size={16} className="text-primary" /> },
  { title: 'Data Science Workshop - NIT Trichy', icon: <Award size={16} className="text-pink-400" /> },
  { title: 'AR & VR Workshop - PSG College', icon: <CheckCircle size={16} className="text-cyan-400" /> }
];


const Education = () => {
  return (
    <section id="education" className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>

        {/* Education & Achievements Column */}
        <div>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
            <span className="text-glitch" data-text="Academic Foundation" style={{ color: 'var(--primary)' }}>Academic Foundation</span>
          </h2>


          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '4rem' }}>
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, borderColor: 'var(--primary)' }}
                className="glass-card holographic"
                style={{ padding: '2rem', border: '1px solid hsla(0, 0%, 100%, 0.05)' }}
              >
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ padding: '0.8rem', borderRadius: '1rem', background: 'hsla(182, 100%, 50%, 0.1)', color: 'var(--primary)', height: 'fit-content', boxShadow: '0 0 15px hsla(182, 100%, 50%, 0.1)' }}>
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.4rem', letterSpacing: '-0.01em' }}>{edu.degree}</h3>
                    <p style={{ color: 'var(--text-dim)', marginBottom: '0.75rem', fontSize: '1rem' }}>{edu.institution}</p>
                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem' }}>
                      <span style={{ color: 'var(--secondary)', fontWeight: 700 }}>{edu.year}</span>
                      <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{edu.score}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
            <span className="text-glitch" data-text="Key Achievements" style={{ color: 'var(--secondary)' }}>Key Achievements</span>
          </h2>


          <div className="glass-card holographic" style={{ padding: '2.5rem', border: '1px solid hsla(0, 0%, 100%, 0.05)' }}>
            {achievements.map((ach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.75rem' }}
              >
                <Trophy size={20} className="text-pink-500" style={{ flexShrink: 0, marginTop: '0.2rem', filter: 'drop-shadow(0 0 5px var(--accent))' }} />
                <p style={{ fontSize: '1rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>{ach}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications & Workshops Column */}
        <div>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
            <span className="text-glitch" data-text="Certifications" style={{ color: 'var(--primary)' }}>Certifications</span>
          </h2>


          <div className="glass-card holographic" style={{ padding: '2.5rem', border: '1px solid hsla(0, 0%, 100%, 0.05)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}
                >
                  <div style={{ padding: '0.4rem', borderRadius: '50%', background: 'hsla(0,0%,100%,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {cert.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '1rem', fontWeight: 600, color: '#fff' }}>{cert.title}</p>

                    <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginTop: '0.4rem' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Verified Credential</span>
                      <ExternalLink size={12} style={{ color: 'var(--primary)' }} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
