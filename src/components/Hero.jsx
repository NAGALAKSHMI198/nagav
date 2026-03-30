import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, ArrowRight, Download, Cpu, Zap, Activity } from 'lucide-react';

const Github = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const Linkedin = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  const stats = [
    { icon: <Cpu size={20} />, label: 'Machine Learning Engineer' },
    { icon: <Cpu size={20} />, label: 'AI Architect' },
    { icon: <Zap size={20} />, label: 'Edge Specialist' },
    { icon: <Activity size={20} />, label: 'Data Scientist' },
  ];

  return (
    <section ref={containerRef} className="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: '80px' }}>
      <div className="scan-line"></div>
      
      {/* Background Decorative Elements */}
      <div style={{ position: 'absolute', top: '10%', right: '5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(0, 242, 255, 0.05) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(157, 0, 255, 0.05) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 0 }} />

      <motion.div
        className="container"
        style={{ position: 'relative', zIndex: 1, y: yText, opacity, scale }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>


          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: 'clamp(3.5rem, 10vw, 6rem)', fontWeight: 900, lineHeight: 0.9, marginBottom: '2.5rem', letterSpacing: '-0.04em' }}
          >
            <span style={{ display: 'block', color: '#fff' }}>Nagalakshmi</span>
            <span className="text-gradient" style={{ display: 'block', filter: 'drop-shadow(0 0 20px rgba(0, 242, 255, 0.2))' }}>Portfolio</span>
          </motion.h1>

          {/* AI & Hard Work Quote */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            style={{ marginBottom: '1.5rem' }}
          >
            <p style={{ fontSize: '1rem', color: 'var(--primary)', fontStyle: 'italic', fontWeight: 600, letterSpacing: '0.04em', opacity: 0.85 }}>
              &ldquo;The combination of hard work and AI is not just the future — it's the only way forward.&rdquo;
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ fontSize: '1.25rem', color: 'var(--text-dim)', marginBottom: '3.5rem', maxWidth: '700px', margin: '0 auto 4rem', lineHeight: 1.6, fontWeight: 500 }}
          >
            Bridging the gap between <span style={{ color: '#fff' }}>Raw Data</span> and <span style={{ color: 'var(--primary)' }}>Actionable Intelligence</span>. 
            Specialized in Deep Learning, Computer Vision, and Edge AI deployment.
          </motion.p>

          {/* Quick Stats/Roles */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '4rem', flexWrap: 'wrap' }}
          >
            {stats.map((stat, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', letterSpacing: '0.05em', fontWeight: 600 }}>
                {stat.icon}
                <span>{stat.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            style={{ display: 'flex', gap: '2rem', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}
          >
            <a href="#projects" className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1rem', borderRadius: '3rem' }}>
              Strategic Ops <ArrowRight size={20} />
            </a>
            
            <a href="/Nagalakshmi_Resume.pdf" download="Nagalakshmi_Resume.pdf" className="btn-primary" style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255, 255, 255, 0.15)', padding: '1rem 2.5rem', fontSize: '1rem', borderRadius: '3rem' }}>
              Resume <Download size={20} />
            </a>

            <div style={{ display: 'flex', gap: '1.25rem', padding: '0 1rem' }}>
              <motion.a whileHover={{ y: -5, color: 'var(--primary)' }} href="https://github.com/NAGALAKSHMI198" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-dim)' }}>
                <Github size={24} />
              </motion.a>
              <motion.a whileHover={{ y: -5, color: 'var(--primary)' }} href="https://www.linkedin.com/in/nagalakshmib2029?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-dim)' }}>
                <Linkedin size={24} />
              </motion.a>
              <motion.a whileHover={{ y: -5, color: 'var(--primary)' }} href="mailto:balalatha198@gmail.com" style={{ color: 'var(--text-dim)' }}>
                <Mail size={24} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Hero Visual: Subtle Animated Grid or Lines could go here */}
    </section>
  );
};

export default Hero;
