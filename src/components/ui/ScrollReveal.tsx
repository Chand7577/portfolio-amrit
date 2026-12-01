'use client';

import React, { useEffect, useRef, useState } from 'react';

type RevealDirection = 'up' | 'left' | 'right' | 'none';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: RevealDirection;
  distance?: number;
  duration?: number;
  className?: string;
}

/**
 * Lightweight, GPU-only scroll reveal (transform + opacity, once: true).
 * Respects prefers-reduced-motion and triggers zero layout shifts.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  distance = 16,
  duration = 560,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'up'
      ? `translate3d(0, ${distance}px, 0)`
      : direction === 'left'
        ? `translate3d(-${distance}px, 0, 0)`
        : direction === 'right'
          ? `translate3d(${distance}px, 0, 0)`
          : 'translate3d(0, 0, 0)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
