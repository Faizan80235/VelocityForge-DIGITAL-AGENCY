import React, { useState, useEffect } from 'react';

const CustomCursor = ({ 
  size = 24, 
  color = '#007bff', 
  opacity = 0.2, 
  transition = 'all 0.1s ease-out',
  zIndex = 50 
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    const handleMouseEnter = (e) => {
      // Check if hovering over interactive elements
      const target = e.target;
      const isInteractive = target.matches('button, a, input, textarea, select, [role="button"], .btn, .clickable');
      setIsHovering(isInteractive);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    // Add event listeners
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseEnter);
    document.addEventListener('mouseout', handleMouseLeave);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseEnter);
      document.removeEventListener('mouseout', handleMouseLeave);
    };
  }, []);

  return (
    <div
      className="position-fixed rounded-circle"
      style={{
        width: `${isHovering ? size * 1.5 : size}px`,
        height: `${isHovering ? size * 1.5 : size}px`,
        backgroundColor: color,
        opacity: isHovering ? opacity * 1.5 : opacity,
        pointerEvents: 'none',
        zIndex: zIndex,
        left: `${mousePosition.x}%`,
        top: `${mousePosition.y}%`,
        transform: 'translate(-50%, -50%)',
        transition: transition,
        mixBlendMode: 'difference', // Creates interesting blend effects
      }}
    />
  );
};

export default CustomCursor;