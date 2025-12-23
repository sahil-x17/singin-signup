import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

function AnimatedCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const { isDark } = useTheme();
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Main cursor dot - fast and responsive
  const dotXSpring = useSpring(cursorX, { damping: 30, stiffness: 900, mass: 0.5 });
  const dotYSpring = useSpring(cursorY, { damping: 30, stiffness: 900, mass: 0.5 });
  
  // Outer ring - slower, creates trailing effect
  const ringXSpring = useSpring(cursorX, { damping: 15, stiffness: 200, mass: 1 });
  const ringYSpring = useSpring(cursorY, { damping: 15, stiffness: 200, mass: 1 });

  useEffect(() => {
    // Check if device supports hover (not a touch device)
    const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setIsTouchDevice(!hasHover);

    if (!hasHover) return; // Don't attach listeners on touch devices

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 10); // Center offset for 20px cursor
      cursorY.set(e.clientY - 10);
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    
    const interactiveElements = document.querySelectorAll(
      'a, button, input, label, [role="button"], .auth-button, .social-button, .theme-toggle, .file-upload-label, .checkbox-label'
    );
    
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [cursorX, cursorY]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  const cursorColor = isDark 
    ? 'linear-gradient(135deg, #818cf8 0%, #a5b4fc 100%)'
    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="custom-cursor"
        style={{
          translateX: dotXSpring,
          translateY: dotYSpring,
          background: cursorColor,
        }}
        animate={{
          scale: isHovering ? 1.8 : isClicking ? 0.8 : 1,
          opacity: 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
          mass: 0.5,
        }}
      />
      
      {/* Outer ring - trailing effect */}
      <motion.div
        className="custom-cursor-ring"
        style={{
          translateX: ringXSpring,
          translateY: ringYSpring,
          borderColor: isDark ? 'rgba(129, 140, 248, 0.4)' : 'rgba(102, 126, 234, 0.4)',
        }}
        animate={{
          scale: isHovering ? 2 : isClicking ? 0.6 : 1,
          opacity: isHovering ? 0.6 : 0.4,
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 20,
          mass: 1,
        }}
      />
    </>
  );
}

export default AnimatedCursor;

