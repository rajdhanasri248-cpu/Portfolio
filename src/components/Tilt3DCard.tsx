import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 7,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    glowX: 50,
    glowY: 50,
    glowOpacity: 0,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`,
      glowX: x * 100,
      glowY: y * 100,
      glowOpacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setStyle((prev) => ({
      ...prev,
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      glowOpacity: 0,
    }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: style.transform,
        transition:
          style.glowOpacity === 0
            ? 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 120ms ease-out',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
      className={`relative ${className}`}
    >
      {children}
      {/* Subtle cursor-tracking violet specular sheen */}
      <div
        aria-hidden="true"
        style={{
          opacity: style.glowOpacity,
          background: `radial-gradient(380px circle at ${style.glowX}% ${style.glowY}%, rgba(167, 139, 250, 0.12), transparent 55%)`,
          transition: 'opacity 250ms ease',
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-10"
      />
    </div>
  );
}
