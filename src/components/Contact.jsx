import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';

const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const PhoneIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.36 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.1a16 16 0 0 0 6 6l.44-.44a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16l-.08.92z"></path>
  </svg>
);

const contactLinks = [
  {
    icon: <Mail size={26} />,
    label: 'Email',
    value: 'balalatha198@gmail.com',
    href: 'mailto:balalatha198@gmail.com',
    color: 'var(--primary)',
    bg: 'rgba(0, 242, 255, 0.08)',
    border: 'rgba(0, 242, 255, 0.25)',
    description: 'Click to send me an email directly'
  },
  {
    icon: <PhoneIcon size={26} />,
    label: 'Phone',
    value: '+91 9952607794',
    href: 'tel:+919952607794',
    color: '#39FF14',
    bg: 'rgba(57, 255, 20, 0.08)',
    border: 'rgba(57, 255, 20, 0.25)',
    description: 'Available for calls & WhatsApp'
  },
  {
    icon: <LinkedinIcon size={26} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/nagalakshmib2029',
    href: 'https://www.linkedin.com/in/nagalakshmib2029?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    color: '#0A66C2',
    bg: 'rgba(10, 102, 194, 0.08)',
    border: 'rgba(10, 102, 194, 0.25)',
    description: 'Connect with me professionally'
  },
  {
    icon: <GithubIcon size={26} />,
    label: 'GitHub',
    value: 'github.com/NAGALAKSHMI198',
    href: 'https://github.com/NAGALAKSHMI198',
    color: '#fff',
    bg: 'rgba(255, 255, 255, 0.05)',
    border: 'rgba(255, 255, 255, 0.15)',
    description: 'Check out my code & projects'
  },
  {
    icon: <MapPin size={26} />,
    label: 'Location',
    value: 'Trichy, Tamil Nadu, India',
    href: 'https://maps.google.com/?q=Trichy,Tamil+Nadu',
    color: 'var(--secondary)',
    bg: 'rgba(157, 0, 255, 0.08)',
    border: 'rgba(157, 0, 255, 0.25)',
    description: 'Open for remote & on-site opportunities'
  }
];

const Contact = () => {
  return (
    <section id="contact" className="container" style={{ position: 'relative', overflow: 'hidden' }}>
      <h2 className="section-title"><span className="text-gradient">Get In Touch</span></h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '3rem' }}
      >
        <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1rem' }}>
          Let's build something <span className="text-gradient">extraordinary.</span>
        </h3>
        <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.8 }}>
          Whether you have a question, an opportunity, or just want to discuss AI and tech — click any link below to connect with me instantly.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', maxWidth: '900px', margin: '0 auto' }}>
        {contactLinks.map((item, index) => (
          <motion.a
            key={index}
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -6, scale: 1.02, boxShadow: `0 10px 40px ${item.bg}` }}
            className="glass-card"
            style={{
              padding: '1.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              borderRadius: '1.25rem',
              border: `1px solid ${item.border}`,
              background: item.bg,
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            <div style={{
              padding: '0.85rem',
              borderRadius: '0.85rem',
              background: item.bg,
              color: item.color,
              border: `1px solid ${item.border}`,
              flexShrink: 0
            }}>
              {item.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.2rem' }}>{item.label}</p>
              <p style={{ color: '#fff', fontSize: '1rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.value}</p>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{item.description}</p>
            </div>
            <div style={{ color: item.color, opacity: 0.6, fontSize: '1.3rem', flexShrink: 0 }}>→</div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Contact;
