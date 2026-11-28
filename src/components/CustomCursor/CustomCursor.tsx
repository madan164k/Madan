'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  // Position tracking using refs to prevent ANY React re-renders on mousemove
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const isVisible = useRef(false);
  const isMouseDown = useRef(false);
  const currentCursorType = useRef<string | null>(null);
  const currentCursorLabel = useRef<string>('');
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // Check if device supports hover and fine pointer (mouse/trackpad). If touch-only, do not initialize.
    const isTouchOrCoarse = window.matchMedia('(hover: none) or (pointer: coarse)').matches;
    if (isTouchOrCoarse) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lerpFactor = prefersReducedMotion ? 1.0 : 0.16;

    const container = containerRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;

    if (!container || !dot || !ring || !label) {
      return;
    }

    // Animation loop using requestAnimationFrame and linear interpolation (lerp)
    const animate = () => {
      if (isVisible.current) {
        // Dot follows cursor immediately
        dot.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;

        // Ring follows with smooth interpolation
        ringPos.current.x += (mousePos.current.x - ringPos.current.x) * lerpFactor;
        ringPos.current.y += (mousePos.current.y - ringPos.current.y) * lerpFactor;

        ring.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    // Mouse movement handler
    const onMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!isVisible.current) {
        isVisible.current = true;
        // Snap initial ring position to prevent flying across screen on first entry
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
        container.classList.remove('is-hidden');
      }
    };

    // Mouse down / up handlers for click feedback
    const onMouseDown = () => {
      isMouseDown.current = true;
      container.classList.add('is-active');
    };

    const onMouseUp = () => {
      isMouseDown.current = false;
      container.classList.remove('is-active');
    };

    // Mouse leave / enter viewport
    const onMouseLeave = () => {
      isVisible.current = false;
      container.classList.add('is-hidden');
    };

    const onMouseEnter = () => {
      isVisible.current = true;
      container.classList.remove('is-hidden');
    };

    // Global event delegation for hover detection
    const onPointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // 1. Explicit data-cursor or data-cursor-text attributes
      const cursorTarget = target.closest<HTMLElement>('[data-cursor], [data-cursor-text]');
      if (cursorTarget) {
        const customType = cursorTarget.getAttribute('data-cursor') || 'view';
        const customText = cursorTarget.getAttribute('data-cursor-text') || (customType === 'view' ? 'View ↗' : '');
        
        applyCursorState(customType, customText);
        return;
      }

      // 2. Interactive buttons, CTAs, submit inputs
      const buttonTarget = target.closest<HTMLElement>('button, [role="button"], input[type="submit"], input[type="button"], .btn');
      if (buttonTarget) {
        applyCursorState('button', '');
        return;
      }

      // 3. Project articles / cards
      const articleTarget = target.closest<HTMLElement>('article, [data-project-card]');
      if (articleTarget) {
        applyCursorState('view', 'View ↗');
        return;
      }

      // 4. Text inputs and textareas
      const textTarget = target.closest<HTMLElement>('input[type="text"], input[type="email"], input[type="tel"], textarea');
      if (textTarget) {
        applyCursorState('text', '');
        return;
      }

      // 5. Links and anchors
      const linkTarget = target.closest<HTMLElement>('a');
      if (linkTarget) {
        applyCursorState('link', '');
        return;
      }

      // Default state
      resetCursorState();
    };

    const onPointerOut = (e: MouseEvent) => {
      const related = e.relatedTarget as HTMLElement | null;
      if (!related || !related.closest('a, button, [role="button"], article, input, textarea, [data-cursor], [data-cursor-text]')) {
        resetCursorState();
      }
    };

    const applyCursorState = (type: string, text: string) => {
      if (currentCursorType.current === type && currentCursorLabel.current === text) {
        return;
      }

      // Remove existing modifier classes
      container.classList.remove('is-link', 'is-button', 'is-view', 'is-text');

      currentCursorType.current = type;
      currentCursorLabel.current = text;

      if (type) {
        container.classList.add(`is-${type}`);
      }

      if (text && label) {
        label.textContent = text;
      } else if (label) {
        label.textContent = '';
      }
    };

    const resetCursorState = () => {
      if (!currentCursorType.current) return;
      container.classList.remove('is-link', 'is-button', 'is-view', 'is-text');
      currentCursorType.current = null;
      currentCursorLabel.current = '';
      if (label) label.textContent = '';
    };

    // Attach passive listeners for maximum performance
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave, { passive: true });
    document.addEventListener('mouseenter', onMouseEnter, { passive: true });
    document.addEventListener('mouseover', onPointerOver, { passive: true });
    document.addEventListener('mouseout', onPointerOut, { passive: true });

    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', onPointerOver);
      document.removeEventListener('mouseout', onPointerOut);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="custom-cursor-container is-hidden"
      aria-hidden="true"
    >
      <div ref={dotRef} className="custom-cursor-dot" />
      <div ref={ringRef} className="custom-cursor-ring">
        <span ref={labelRef} className="custom-cursor-label" />
      </div>
    </div>
  );
}
