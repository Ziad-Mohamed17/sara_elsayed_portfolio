import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CustomCursor.css';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'pointer' | 'project'
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    if (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024) {
      return undefined;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target;
      if (target && target.closest) {
        if (target.closest('[data-cursor="project"]')) {
          setCursorMode('project');
        } else if (target.closest('a, button, input, textarea, [role="button"]')) {
          setCursorMode('pointer');
        } else {
          setCursorMode('default');
        }
      }
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`custom-cursor-dot ${visible ? 'is-visible' : ''} is-${cursorMode}`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`custom-cursor-ring ${visible ? 'is-visible' : ''} is-${cursorMode}`}
      >
        {cursorMode === 'project' && <span className="cursor-label">View</span>}
      </div>
    </>
  );
}
