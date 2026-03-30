import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Cpu, Mic, MicOff, Volume2, VolumeX, Shield } from 'lucide-react';

// ─── Advanced Knowledge Base ───────────────────────────────────────────────
const knowledgeBase = [
  // Greetings
  {
    keywords: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good evening', 'sup', 'yo'],
    response: "Neural link established. I am Core-AI, the digital intelligence layer for Nagalakshmi's portfolio. I can provide detailed technical specifications on her projects, research, and expertise. How can I assist your inquiry today?"
  },
  // Identity
  {
    keywords: ['who are you', 'what are you', 'about you', 'your name'],
    response: "I am Core-AI — a specialized neural assistant integrated into this portfolio. I possess real-time access to Nagalakshmi's project repositories, technical certifications, and academic background. I am designed to provide precise information regarding her capabilities as an AI Engineer."
  },
  // About Nagalakshmi
  {
    keywords: ['about', 'who is nagalakshmi', 'nagalakshmi', 'tell me about her', 'who is she'],
    response: "Nagalakshmi B is a final-year B.Tech specialist in Artificial Intelligence and Data Science at DSEC. Her focus lies at the intersection of Deep Learning and Healthcare, with extensive experience in building autonomous systems like Smart Medicine Robots and diagnostic tools for MRI analysis. Current academic standing: CGPA 8.0."
  },
  // Projects — General
  {
    keywords: ['projects', 'work', 'portfolio', 'what has she built', 'creations'],
    response: "Nagalakshmi has engineered several high-impact AI systems:\n1. Brain Tumor Classification (CNN + MRI Analysis)\n2. Bronchiectasis Diagnostics (ML Ensemble Models)\n3. Deepfake Forensic Analysis (Spatial-Frequency DL)\n4. Retail Price Optimization (Predictive Analytics)\n5. Autonomous Medicine Dispensing Robot (Edge AI + IoT)\n6. Arrhythmia Monitoring System (ESP32 Signal Processing)\n\nWhich technical module would you like to deep-dive into?"
  },
  // Specific Projects
  {
    keywords: ['brain tumor', 'tumor', 'mri', 'cnn classification'],
    response: "Brain Tumor Detection: This system utilizes a Convolutional Neural Network (CNN) architecture to classify MRI scans into four specific categories: Glioma, Meningioma, Pituitary, or No Tumor. It incorporates custom image preprocessing pipelines developed in TensorFlow and Keras to ensure clinical-grade accuracy."
  },
  {
    keywords: ['bronchiectasis', 'lung', 'respiratory', 'logistic regression', 'random forest'],
    response: "Bronchiectasis Prediction: An early-diagnostic framework utilizing an ensemble of Logistic Regression, Random Forest, and SVM architectures. It analyzes longitudinal clinical data points to identify high-risk respiratory indicators before symptomatic escalation."
  },
  {
    keywords: ['deepfake', 'fake', 'detection', 'manipulation', 'forensic'],
    response: "Deepfake Detection: A digital forensic tool designed to identify manipulated facial vectors in real-time. It leverages spatial-frequency analysis to detect pixel-level inconsistencies that are characteristic of GAN-generated content."
  },
  {
    keywords: ['retail', 'price', 'optimization', 'revenue', 'pricing'],
    response: "Retail Price Optimization: A predictive analytics engine that models market elasticity and seasonal trends. It uses XGBoost and Scikit-learn to suggest dynamic pricing strategies aimed at maximizing total revenue and operational efficiency."
  },
  {
    keywords: ['medicine', 'robot', 'dispensing', 'iot', 'raspberry pi', 'edge ai', 'robotic'],
    response: "Smart Medicine Dispensing Robot: An autonomous Edge AI platform designed for hospital environments. It performs real-time obstacle avoidance and patient verification using local inference on a Raspberry Pi, eliminating the latency of cloud-based processing."
  },
  {
    keywords: ['arrhythmia', 'ecg', 'esp32', 'wearable', 'heart', 'heartbeat'],
    response: "Arrhythmia Monitoring: A wearable ECG analysis platform powered by the ESP32. It implements real-time Fourier signal transformations to identify irregular cardiac rhythms and provides explainable AI outputs for medical review."
  },
  // Skills
  {
    keywords: ['skills', 'tech', 'stack', 'technologies', 'languages', 'tools', 'expertise'],
    response: "Nagalakshmi's technical stack includes:\n- Languages: Python, JavaScript\n- Libraries/Frameworks: TensorFlow, Keras, Scikit-learn, PyTorch, XGBoost\n- Computer Vision: OpenCV, YOLO, Image Processing\n- Data Science: NumPy, Pandas, Matplotlib, Seaborn\n- Cloud/DevOps: GCP, AWS, Git, Vercel\n- Hardware: ESP32, Raspberry Pi, Edge AI sensors"
  },
  {
    keywords: ['python', 'tensorflow', 'keras', 'pytorch', 'scikit'],
    response: "Python serves as the core language for all AI development. She utilizes TensorFlow and Keras for deep learning architectures and Scikit-learn for robust machine learning pipelines. She is currently expanding her expertise into distributed cloud computing on GCP."
  },
  {
    keywords: ['opencv', 'yolo', 'computer vision', 'cv', 'image processing'],
    response: "In the Computer Vision domain, Nagalakshmi specializes in real-time object detection using the YOLO framework and advanced image manipulation with OpenCV, specifically for medical imaging and autonomous navigation."
  },
  // Education
  {
    keywords: ['education', 'degree', 'college', 'university', 'btech', 'b.tech', 'cgpa', 'gpa', 'grades'],
    response: "Academic Foundation:\n- B.Tech in Artificial Intelligence & Data Science (2022–2026)\n  Dhanalakshmi Srinivasan Engineering College, Perambalur\n  Current Cumulative GPA: 8.0\n\n- Higher Secondary Education (HSC) — 2022\n  Boiler Plant Boys HSS, Trichy"
  },
  // Experience
  {
    keywords: ['experience', 'internship', 'intern', 'work experience', 'job', 'kaashiv', 'remark'],
    response: "Professional Experience:\n- Machine Learning Intern at Kaashiv Infotech: Developed production-level ML and NLP pipelines using industry-standard Python frameworks.\n- GenAI & ML Intern at Remark Skill Education: Engineered a Retail Price Optimization engine using advanced regression techniques and XGBoost."
  },
  // Achievements & Certifications
  {
    keywords: ['achievement', 'award', 'prize', 'nexus', 'hackathon', 'competition', 'won'],
    response: "Key Achievements:\n- Secured 2nd Place for 'Virtual Assistant' research at NEXUS-2k24, Kongu Engineering College.\n- Presented 'AI Scribe for Visually Impaired' at Anna University Regional Campus, Madurai.\n- Finalist in CodeVedya 2025 Hackathon (IIT Madras & Manipal Collaboration)."
  },
  {
    keywords: ['certification', 'certificate', 'courses', 'learning', 'iit', 'accenture', 'bcg', 'sololearn'],
    response: "Professional Certifications:\n- Python Developer - SoloLearn\n- Data Analytics & Visualization - Accenture\n- Data Science Strategic Analysis - BCG X\n- Deep Learning Certification - IIT Madras\n- Data Science Specialization - NIT Trichy"
  },
  // Contact
  {
    keywords: ['contact', 'email', 'hire', 'connect', 'reach', 'message', 'talk', 'collaborate'],
    response: "For professional inquiries or collaboration:\n- Email: balalatha198@gmail.com\n- Phone: +91 9952607794\n- LinkedIn: linkedin.com/in/nagalakshmib2029\n- GitHub: github.com/NAGALAKSHMI198\n\nYou may also find integrated contact links at the bottom of the main interface."
  },
  // Location
  {
    keywords: ['location', 'where', 'city', 'trichy', 'tamil nadu', 'india'],
    response: "Nagalakshmi is currently located in Trichy, Tamil Nadu, India. She is available for remote roles globally and on-site opportunities across India."
  },
  // Hiring/Recruiter
  {
    keywords: ['hire', 'hiring', 'recruiter', 'opportunity', 'offer', 'job offer'],
    response: "Nagalakshmi is actively seeking AI/ML engineering roles, internships, or research positions. She offers a blend of technical proficiency in Python and real-world project execution in Healthcare AI and Edge Computing. Direct inquiries can be sent to balalatha198@gmail.com."
  },
  // Resume
  {
    keywords: ['resume', 'cv', 'download', 'curriculum vitae'],
    response: "Nagalakshmi's technical resume can be accessed and downloaded via the 'Resume' trigger in the landing section of this portfolio."
  },
  // Thanks
  {
    keywords: ['thank', 'thanks', 'thank you', 'bye', 'goodbye', 'see you'],
    response: "Acknowledged. If you require further technical data or wish to analyze another module, I remain on standby. End of transmission."
  },
];

const FALLBACK = "Query parameters not recognized. Please specify a technical area such as 'projects', 'skills', 'experience', or 'education'. You may also initiate a 'system scan' for status verification.";

// ─── Voice synthesis config ─────────────────────────────────────────────────
const speak = (text, enabled) => {
  if (!enabled || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1.05;
  utterance.volume = 1;

  // Try to pick a premium English voice
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.name.includes('Google') && v.lang.startsWith('en')) || voices.find(v => v.lang.startsWith('en'));
  if (preferred) utterance.voice = preferred;
  window.speechSynthesis.speak(utterance);
};

// ─── Component ───────────────────────────────────────────────────────────────
const NeuralAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Neural link established. I am Core-AI. How may I assist your exploration of Nagalakshmi's portfolio?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(true);
  const [isScanning, setIsScanning] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        handleSend(transcript);
      };
      rec.onerror = () => setIsListening(false);
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const toggleListening = () => {
    const rec = recognitionRef.current;
    if (!rec) { alert("Speech recognition not supported in this browser."); return; }
    if (isListening) {
      rec.stop();
    } else {
      setIsListening(true);
      rec.start();
    }
  };

  const handleSend = (textOverride) => {
    const finalInput = typeof textOverride === 'string' ? textOverride : input;
    if (!finalInput || !finalInput.trim()) return;
    const userMessage = finalInput.trim();
    setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
    setInput('');
    setIsTyping(true);

    const lowerInput = userMessage.toLowerCase();

    if (lowerInput.includes('scan') || lowerInput.includes('analyze') || lowerInput.includes('system')) {
      handleSystemScan();
      return;
    }

    setTimeout(() => {
      let botResponse = FALLBACK;
      for (const entry of knowledgeBase) {
        if (entry.keywords.some(kw => lowerInput.includes(kw))) {
          botResponse = entry.response;
          break;
        }
      }
      setIsTyping(false);
      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
      speak(botResponse, isSpeaking);
    }, 800 + Math.random() * 400);
  };

  const handleSystemScan = () => {
    setIsScanning(true);
    const steps = [
      "Initiating diagnostic sequence...",
      "Scanning UI architecture layer...",
      "Analyzing neural background engine parameters...",
      "Verifying core project modules and linked dependencies...",
      "Finalizing system integrity check...",
      "Verification complete. All portfolio systems are operating at peak technical parameters."
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i === steps.length - 1) {
        clearInterval(interval);
        setIsScanning(false);
        setIsTyping(false);
        setMessages(prev => [...prev, { text: steps[i], isBot: true }]);
        speak(steps[i], isSpeaking);
      } else {
        setMessages(prev => [...prev, { text: steps[i], isBot: true }]);
        i++;
      }
    }, 600);
  };

  return (
    <>
      <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 50 }}>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="glass-card holographic"
              style={{
                width: '390px',
                height: '540px',
                marginBottom: '1rem',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 30px rgba(0,242,255,0.1)',
                border: '1px solid var(--primary)'
              }}
            >
              {/* Header */}
              <div style={{ padding: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,242,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <div style={{ position: 'relative' }}>
                    <Cpu size={22} className="text-cyan-400" />
                    <span style={{ position: 'absolute', top: -2, right: -2, width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%', boxShadow: '0 0 10px var(--accent)' }}></span>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, letterSpacing: '0.05em', fontSize: '1rem' }}>Core-AI Assistant</div>
                    <div style={{ fontSize: '0.65rem', color: isScanning ? '#ff0' : 'var(--primary)', opacity: 0.8, letterSpacing: '1px' }}>
                      {isScanning ? '● SCANNING...' : '● SYSTEM ONLINE'}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => setIsSpeaking(!isSpeaking)} style={{ background: 'none', border: 'none', color: isSpeaking ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer' }} title={isSpeaking ? "Mute" : "Unmute"}>
                    {isSpeaking ? <Volume2 size={18} /> : <VolumeX size={18} />}
                  </button>
                  <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div style={{ flex: 1, padding: '1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'rgba(2,2,4,0.4)' }}>
                {messages.map((msg, idx) => (
                  <motion.div
                    initial={{ opacity: 0, x: msg.isBot ? -10 : 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={idx}
                    style={{ alignSelf: msg.isBot ? 'flex-start' : 'flex-end', maxWidth: '88%' }}
                  >
                    <div style={{
                      padding: '0.85rem 1.1rem',
                      borderRadius: '1.2rem',
                      borderBottomLeftRadius: msg.isBot ? 0 : '1.2rem',
                      borderBottomRightRadius: !msg.isBot ? 0 : '1.2rem',
                      background: msg.isBot ? 'rgba(0,242,255,0.08)' : 'rgba(157,0,255,0.15)',
                      border: msg.isBot ? '1px solid rgba(0,242,255,0.2)' : '1px solid rgba(157,0,255,0.2)',
                      color: '#fff',
                      fontSize: '0.875rem',
                      lineHeight: 1.6,
                      whiteSpace: 'pre-line'
                    }}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <div style={{ alignSelf: 'flex-start', padding: '0.85rem 1.1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '1.2rem', borderBottomLeftRadius: 0 }}>
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ display: 'flex', gap: '6px' }}>
                      <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                      <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                      <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                    </motion.div>
                    {isScanning && <div style={{ fontSize: '0.6rem', color: 'var(--primary)', marginTop: '0.4rem', letterSpacing: '1px' }}>ANALYSIS IN PROGRESS...</div>}
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Chips */}
              <div style={{ padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', overflowX: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)', flexWrap: 'wrap' }}>
                {['Projects', 'Skills', 'Experience', 'Certifications', 'Contact', 'Hire Me'].map((chip) => (
                  <motion.button
                    key={chip}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSend(chip)}
                    style={{ padding: '0.3rem 0.8rem', borderRadius: '1rem', background: chip === 'Hire Me' ? 'rgba(0,242,255,0.15)' : 'rgba(255,255,255,0.05)', border: chip === 'Hire Me' ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.1)', color: chip === 'Hire Me' ? 'var(--primary)' : '#fff', fontSize: '0.7rem', cursor: 'pointer', whiteSpace: 'nowrap' }}
                  >
                    {chip}
                  </motion.button>
                ))}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSystemScan}
                  disabled={isScanning}
                  style={{ padding: '0.3rem 0.8rem', borderRadius: '1rem', background: 'rgba(0,242,255,0.1)', border: '1px solid rgba(0,242,255,0.3)', color: 'var(--primary)', fontSize: '0.7rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap' }}
                >
                  <Shield size={12} /> System Scan
                </motion.button>
              </div>

              {/* Input */}
              <div style={{ padding: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <button
                  onClick={toggleListening}
                  style={{
                    background: isListening ? 'rgba(255,0,0,0.15)' : 'rgba(255,255,255,0.05)',
                    border: '1px solid ' + (isListening ? 'rgba(255,0,0,0.4)' : 'rgba(255,255,255,0.1)'),
                    borderRadius: '50%', width: '40px', height: '40px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: isListening ? '#ff4d4d' : 'var(--text-muted)'
                  }}
                >
                  {isListening ? <Mic size={18} /> : <MicOff size={18} />}
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={isListening ? '🎙 Listening...' : 'Ask Core-AI anything...'}
                  style={{ flex: 1, background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', padding: '0.65rem 1rem', color: '#fff', outline: 'none', fontSize: '0.9rem' }}
                />
                <button
                  onClick={() => handleSend()}
                  style={{ background: 'var(--primary)', border: 'none', borderRadius: '0.75rem', width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#000', boxShadow: '0 0 15px rgba(0,242,255,0.3)' }}
                >
                  <Send size={18} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.1, boxShadow: '0 0 35px rgba(0,242,255,0.7)' }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          style={{
            position: 'absolute', bottom: 0, right: 0,
            width: '64px', height: '64px', borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', boxShadow: '0 0 25px rgba(0,242,255,0.4)', color: '#fff', zIndex: 100
          }}
        >
          {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
          {!isOpen && (
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ position: 'absolute', top: -2, right: -2, width: '12px', height: '12px', background: 'var(--accent)', borderRadius: '50%', border: '2px solid var(--bg)', boxShadow: '0 0 10px var(--accent)' }}
            />
          )}
        </motion.button>
      </div>
    </>
  );
};

export default NeuralAssistant;
