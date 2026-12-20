import React, { useRef, useState, useCallback } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Tarjeta interactiva con efecto tilt 3D sutil y brillo radial que sigue al cursor.
 * Se desactiva automáticamente en pantallas táctiles o cuando el usuario prefiere movimiento reducido.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 5,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<string>('perspective(900px) rotateX(0deg) rotateY(0deg)');
  const [glow, setGlow] = useState<{ x: number; y: number; visible: boolean }>({
    x: 50,
    y: 50,
    visible: false,
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;

      setTransform(
        `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -2px, 0)`
      );
      setGlow({
        x: Math.round(px * 100),
        y: Math.round(py * 100),
        visible: true,
      });
    },
    [maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)');
    setGlow((prev) => ({ ...prev, visible: false }));
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: glow.visible
          ? 'transform 140ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative overflow-hidden will-change-transform ${className}`}
    >
      {/* Brillo sutil que sigue al cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.visible ? 1 : 0,
          background: `radial-gradient(360px circle at ${glow.x}% ${glow.y}%, rgba(34, 211, 238, 0.14), rgba(139, 92, 246, 0.08) 45%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
