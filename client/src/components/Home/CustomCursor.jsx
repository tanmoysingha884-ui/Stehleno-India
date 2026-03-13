import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    const onMouseMove = (e) => {
      const { clientX: x, clientY: y } = e;
      
      // Fast cursor
      gsap.to(cursor, {
        x,
        y,
        duration: 0.1,
        ease: 'power2.out',
      });

      // Lazy follower
      gsap.to(follower, {
        x,
        y,
        duration: 0.6,
        ease: 'power3.out',
      });
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onMouseOver = (e) => {
      const target = e.target;
      const isInteractive = 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.featured__horizontal-card') ||
        target.closest('.works__card');

      if (isInteractive) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className={`custom-cursor ${isHovering ? 'custom-cursor--hover' : ''} ${isClicking ? 'custom-cursor--clicking' : ''}`} 
      />
      <div 
        ref={followerRef} 
        className={`cursor-follower ${isHovering ? 'cursor-follower--hover' : ''} ${isClicking ? 'cursor-follower--clicking' : ''}`} 
      />
    </>
  );
};

export default CustomCursor;
