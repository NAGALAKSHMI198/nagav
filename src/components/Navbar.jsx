import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, Activity, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Intersection Observer for active section tracking
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    const sections = ['about', 'skills', 'projects', 'experience', 'contact'];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <motion.div 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
      style={{
        position: 'fixed', top: '1.5rem', left: 0, width: '100%', zIndex: 100,
        display: 'flex', justifyContent: 'center'
      }}
    >
      <nav style={{
        position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        width: '95%', maxWidth: '1100px',
        padding: '0.6rem 2rem',
        borderRadius: '100px',
        background: isScrolled ? 'hsla(240, 20%, 5%, 0.85)' : 'hsla(240, 20%, 5%, 0.5)',
        backdropFilter: 'blur(20px)',
        border: '1px solid hsla(182, 100%, 50%, 0.2)',
        boxShadow: isScrolled ? '0 15px 40px rgba(0,0,0,0.6), inset 0 0 20px rgba(0, 242, 255, 0.05)' : '0 10px 30px rgba(0,0,0,0.3)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden'
      }}>
        {/* Scroll Progress Bar at the top of the pill */}
        <motion.div 
          style={{ 
            position: 'absolute', top: 0, left: 0, right: 0, height: '2px', 
            background: 'linear-gradient(90deg, transparent, var(--primary), var(--secondary), transparent)',
            scaleX, transformOrigin: '0%', zIndex: 2
          }} 
        />

        {/* Logo/Identity */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: '#fff', position: 'relative', zIndex: 3 }}>
          <div style={{ position: 'relative' }}>
            <Cpu color="var(--primary)" size={26} style={{ filter: 'drop-shadow(0 0 8px var(--primary))' }} />
            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} style={{ position: 'absolute', inset: -2, background: 'var(--primary)', filter: 'blur(8px)', borderRadius: '50%', zIndex: -1 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 900, letterSpacing: '0.05rem', lineHeight: 1 }} className="text-glitch" data-text="NAGALAKSHMI">NAGALAKSHMI</span>
          </div>
        </a>

        {/* Desktop Nav HUD */}
        <div className="desktop-only" style={{ 
          position: 'relative',
          display: 'flex', alignItems: 'center', gap: '0.5rem', 
          background: 'hsla(0,0%,100%,0.05)', 
          padding: '0.4rem', 
          borderRadius: '100px', 
          border: '1px solid hsla(0,0%,100%,0.05)',
          zIndex: 3 
        }}>
          {navLinks.map((link) => (
            <motion.a 
              key={link.name} 
              href={link.href}
              className="nav-link"
              style={{ 
                position: 'relative',
                fontSize: '0.75rem', 
                textTransform: 'uppercase', 
                letterSpacing: '0.15em', 
                fontWeight: 700,
                padding: '0.5rem 1.25rem',
                borderRadius: '100px',
                color: activeSection === link.href.slice(1) ? '#fff' : 'var(--text-muted)',
                transition: 'color 0.3s ease'
              }}
            >
              {activeSection === link.href.slice(1) && (
                <motion.div 
                  layoutId="activeTab"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  style={{ 
                    position: 'absolute', inset: 0, 
                    background: 'hsla(182, 100%, 50%, 0.1)',
                    border: '1px solid hsla(182, 100%, 50%, 0.3)',
                    borderRadius: '100px',
                    zIndex: -1
                  }} 
                />
              )}
              {link.name}
            </motion.a>
          ))}
        </div>
        
        {/* Mobile Toggle */}
        <button 
          className="mobile-only" 
          style={{ 
            background: 'hsla(182, 100%, 50%, 0.1)', 
            border: '1px solid var(--primary)', 
            borderRadius: '50%', 
            width: '45px', 
            height: '45px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            color: 'var(--primary)', 
            cursor: 'pointer', 
            zIndex: 101, 
            boxShadow: '0 0 15px rgba(0, 242, 255, 0.2)' 
          }} 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay HUD - Now outside the navbar pill wrapper */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{ 
              position: 'fixed', 
              top: 0, 
              left: 0, 
              width: '100vw', 
              height: '100vh', 
              background: 'hsla(240, 20%, 2%, 0.98)', 
              backdropFilter: 'blur(40px)', 
              zIndex: 2000, 
              display: 'flex', 
              flexDirection: 'column', 
              padding: '2rem',
              overflow: 'hidden'
            }}
          >
            {/* Dedicated Close Button for clarity */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
              <button 
                onClick={() => setIsMenuOpen(false)}
                style={{ 
                  background: 'hsla(182, 100%, 50%, 0.1)', 
                  border: '1px solid var(--primary)', 
                  borderRadius: '50%', 
                  width: '50px', 
                  height: '50px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'var(--primary)', 
                  cursor: 'pointer',
                  boxShadow: '0 0 20px rgba(0, 242, 255, 0.3)'
                }}
              >
                <X size={28} />
              </button>
            </div>


            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}
                  style={{ 
                    fontSize: '1.75rem', 
                    fontWeight: 900, 
                    color: activeSection === link.href.slice(1) ? 'var(--primary)' : '#fff', 
                    textDecoration: 'none',
                    letterSpacing: '-0.01em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    padding: '0.5rem 0'
                  }}
                >
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', opacity: 0.4, fontVariantNumeric: 'tabular-nums' }}>0{i+1}</span>
                  {link.name}
                  {activeSection === link.href.slice(1) && (
                    <motion.div 
                      layoutId="mobileActiveIndicator" 
                      style={{ height: '4px', flex: 1, background: 'linear-gradient(90deg, var(--primary), transparent)', borderRadius: '2px' }} 
                    />
                  )}
                </motion.a>
              ))}
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>

  );

};

export default Navbar;
