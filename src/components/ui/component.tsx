import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';

interface GlobePulseProps {
  className?: string;
}

export function GlobePulse({ className = '' }: GlobePulseProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = canvas.offsetWidth || 400;
    let phi = 2.6;
    let animationFrameId = 0;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      width: width * 2,
      height: width * 2,
      phi,
      theta: 0.25,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 12500,
      mapBrightness: 4.2,
      baseColor: [0.27, 0.27, 0.27],
      markerColor: [1, 1, 1],
      glowColor: [0.29, 0.29, 0.29],
      markers: [],
      opacity: 1,
    });

    const handleResize = () => {
      if (!canvas) return;
      const nextWidth = canvas.offsetWidth;
      if (nextWidth > 0 && nextWidth !== width) {
        width = nextWidth;
        globe.update({
          width: width * 2,
          height: width * 2,
        });
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    const animate = () => {
      phi += 0.0022;
      globe.update({ phi });
      animationFrameId = requestAnimationFrame(animate);
    };

    if (!prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      globe.destroy();
    };
  }, []);

  return (
    <div className={`relative aspect-square w-full ${className}`}>
      <canvas
        ref={canvasRef}
        className="h-full w-full block"
        style={{ contain: 'layout paint size' }}
      />
    </div>
  );
}
