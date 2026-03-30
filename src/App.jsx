import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';

import NeuralBackground from './components/NeuralBackground';
import NeuralAssistant from './components/NeuralAssistant';
import { AnimatePresence } from 'framer-motion';
import { Cpu } from 'lucide-react';

function App() {
  return (
    <div className="app-container">
      <CustomCursor />
      <NeuralBackground />
      <NeuralAssistant />

      <div className="bg-gradient-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <Navbar />
      
      <AnimatePresence mode="wait">
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>
      </AnimatePresence>

      
      <footer style={{ 
        padding: '4rem 2rem 2rem', 
        borderTop: '1px solid hsla(0,0%,100%,0.05)',
        background: 'linear-gradient(to bottom, transparent, hsla(240,15%,5%,0.5))',
        position: 'relative',
        zIndex: 1
      }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <Cpu color="var(--primary)" size={20} />
              <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>NAGALAKSHMI <span style={{ color: 'var(--primary)' }}>B</span></span>
            </div>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '300px' }}>
              Bridging the gap between raw data and actionable intelligence through Deep Learning and Edge computing.
            </p>
          </div>
          
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: '1.5rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Neural Status</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                <span style={{ width: '6px', height: '6px', background: 'var(--primary)', borderRadius: '50%', boxShadow: '0 0 8px var(--primary)' }}></span>
                System: 100% Operational
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                <span style={{ width: '6px', height: '6px', background: 'var(--secondary)', borderRadius: '50%' }}></span>
                Deployment: Edge Optimized
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                <span style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '50%' }}></span>
                Uptime: 99.9%
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: '1.5rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Quick Nav</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-end' }}>
              <a href="#about" style={{ color: 'var(--text-dim)', textDecoration: 'none', fontSize: '0.9rem' }} className="nav-link">Architecture</a>
              <a href="#projects" style={{ color: 'var(--text-dim)', textDecoration: 'none', fontSize: '0.9rem' }} className="nav-link">Deployments</a>
              <a href="#contact" style={{ color: 'var(--text-dim)', textDecoration: 'none', fontSize: '0.9rem' }} className="nav-link">Secure Link</a>
            </div>
          </div>
        </div>
        
        <div style={{ 
          borderTop: '1px solid hsla(0,0%,100%,0.05)', 
          paddingTop: '2rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>&copy; 2026 Nagalakshmi B. All units operational.</p>
          <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span>PRIVACY_PROTOCOL</span>
            <span>DATA_ENCRYPTION</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
