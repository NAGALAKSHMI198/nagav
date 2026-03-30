import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

const CustomCursor = () => {
  const [isPointer, setIsPointer] = useState(false);
  const [targetName, setTargetName] = useState('');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target;
      const isClickable = 
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('button') ||
        target.closest('a');

      setIsPointer(isClickable);

      if (isClickable) {
        let name = target.textContent?.trim().slice(0, 15) || 'LINK';
        if (name.length === 0) name = 'INTERACTIVE';
        setTargetName(name.toUpperCase());
      } else {
        setTargetName('');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <>
      <style>{`
        .cursor-hud-label {
          background: rgba(2, 2, 4, 0.8);
          backdrop-filter: blur(4px);
          border: 1px solid var(--primary);
          padding: 4px 10px;
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 0 15px rgba(0, 242, 255, 0.2);
        }
      `}</style>
      
      {/* Core Dot (Difference Mode) */}
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: 8,
          height: 8,
          backgroundColor: '#fff',
          borderRadius: '50%',
          zIndex: 9999,
          pointerEvents: 'none',
          mixBlendMode: 'difference',
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Outer HUD Ring (Spring Motion) */}
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: isPointer ? 80 : 35,
          height: isPointer ? 80 : 35,
          border: `1px solid ${isPointer ? 'var(--primary)' : 'rgba(0, 242, 255, 0.3)'}`,
          borderRadius: '50%',
          zIndex: 9998,
          pointerEvents: 'none',
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          background: isPointer ? 'rgba(0, 242, 255, 0.05)' : 'transparent',
          transition: 'width 0.3s, height 0.3s, border-color 0.3s'
        }}
      >
        {/* HUD Brackets (Corner Brackets) - Only visible on hover */}
        {isPointer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', top: -8, left: -8, width: 12, height: 12, borderTop: '2px solid var(--primary)', borderLeft: '2px solid var(--primary)' }} />
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', top: -8, right: -8, width: 12, height: 12, borderTop: '2px solid var(--primary)', borderRight: '2px solid var(--primary)' }} />
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', bottom: -8, left: -8, width: 12, height: 12, borderBottom: '2px solid var(--primary)', borderLeft: '2px solid var(--primary)' }} />
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', bottom: -8, right: -8, width: 12, height: 12, borderBottom: '2px solid var(--primary)', borderRight: '2px solid var(--primary)' }} />
          </>
        )}
      </motion.div>

      {/* Target Data Label Overlay */}
      <AnimatePresence>
        {isPointer && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 50, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8 }}
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              x: cursorXSpring,
              y: cursorYSpring,
              translateY: -50,
              zIndex: 9997,
              pointerEvents: 'none',
            }}
          >
            <div className="cursor-hud-label">
              <span style={{ fontSize: '9px', color: 'var(--primary)', fontWeight: 900, letterSpacing: '2px', textAlign: 'center' }}>[ ANALYSIS_LOCKED ]</span>
              <span style={{ fontSize: '11px', color: '#fff', fontWeight: 600, letterSpacing: '1px', marginTop: '2px' }}>DATA: {targetName}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ripple/Pulse Ring (Difference Mode Trail) */}
      {isPointer && (
        <motion.div
          animate={{ scale: [1, 2], opacity: [0.5, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          style={{
            position: 'fixed',
            left: 0,
            top: 0,
            width: 40,
            height: 40,
            border: '1px solid var(--primary)',
            borderRadius: '50%',
            zIndex: 9996,
            pointerEvents: 'none',
            x: cursorX,
            y: cursorY,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
      )}
    </>
  );
};

export default CustomCursor;
