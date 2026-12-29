import React, { useEffect, useRef } from 'react';

interface GlobalNode {
  lat: number;
  lon: number;
  label: string;
}

const ARBA_MINCH = { lat: 6.02, lon: 37.56, label: 'Arba Minch HQ' };

const GLOBAL_NODES: GlobalNode[] = [
  { lat: 9.03, lon: 38.74, label: 'Addis Ababa' },
  { lat: 51.51, lon: -0.13, label: 'London' },
  { lat: 25.2, lon: 55.27, label: 'Dubai' },
  { lat: 40.71, lon: -74.01, label: 'New York' },
  { lat: 1.35, lon: 103.82, label: 'Singapore' },
  { lat: -1.29, lon: 36.82, label: 'Nairobi' },
  { lat: 52.52, lon: 13.4, label: 'Berlin' },
  { lat: 35.68, lon: 139.69, label: 'Tokyo' },
];

function project(lat: number, lon: number, rotY: number, radius: number, cx: number, cy: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180) + rotY;

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  return {
    x: cx + x,
    y: cy - y,
    z,
    visible: z > -radius * 0.25,
  };
}

export const ArbaMinchTechGlobe: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let rotY = -2.25;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const draw = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.37;

      ctx.clearRect(0, 0, w, h);

      rotY += 0.0028 + pointerRef.current.x * 0.003;

      // Ambient outer glow
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.35, cx, cy, radius * 1.45);
      glow.addColorStop(0, 'rgba(0, 168, 232, 0.24)');
      glow.addColorStop(0.55, 'rgba(0, 135, 205, 0.09)');
      glow.addColorStop(1, 'rgba(0, 34, 77, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Outer orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.00018);
      ctx.strokeStyle = 'rgba(0, 168, 232, 0.24)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.24, radius * 0.42, -0.32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Sphere core gradient
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.3,
        cy - radius * 0.3,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, 'rgba(0, 88, 173, 0.65)');
      sphereGrad.addColorStop(0.65, 'rgba(0, 42, 96, 0.85)');
      sphereGrad.addColorStop(1, 'rgba(0, 20, 48, 0.96)');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(0, 168, 232, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Latitude & Longitude wireframe dots
      for (let lat = -60; lat <= 60; lat += 20) {
        for (let lon = -180; lon < 180; lon += 15) {
          const p = project(lat, lon, rotY, radius, cx, cy);
          if (p.z > 0) {
            const alpha = 0.12 + (p.z / radius) * 0.38;
            ctx.fillStyle = `rgba(125, 211, 252, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.35, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Project Arba Minch origin
      const origin = project(ARBA_MINCH.lat, ARBA_MINCH.lon, rotY, radius, cx, cy);

      // Draw arcs from Arba Minch to global nodes
      GLOBAL_NODES.forEach((node, idx) => {
        const target = project(node.lat, node.lon, rotY, radius, cx, cy);
        if (!origin.visible && !target.visible) return;

        const midX = (origin.x + target.x) / 2;
        const midY = (origin.y + target.y) / 2 - radius * 0.38;

        const arcGrad = ctx.createLinearGradient(origin.x, origin.y, target.x, target.y);
        arcGrad.addColorStop(0, 'rgba(0, 168, 232, 0.95)');
        arcGrad.addColorStop(1, 'rgba(56, 189, 248, 0.25)');

        ctx.strokeStyle = arcGrad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.quadraticCurveTo(midX, midY, target.x, target.y);
        ctx.stroke();

        // Traveling data pulse along arc
        const t = ((time * 0.00045 + idx * 0.19) % 1);
        const px = (1 - t) * (1 - t) * origin.x + 2 * (1 - t) * t * midX + t * t * target.x;
        const py = (1 - t) * (1 - t) * origin.y + 2 * (1 - t) * t * midY + t * t * target.y;

        ctx.fillStyle = '#E0F2FE';
        ctx.beginPath();
        ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (target.z > 0) {
          ctx.fillStyle = '#38BDF8';
          ctx.beginPath();
          ctx.arc(target.x, target.y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Highlight Arba Minch Origin Beacon
      if (origin.z > -radius * 0.15) {
        const pulse = (Math.sin(time * 0.005) + 1) * 0.5;
        ctx.strokeStyle = `rgba(0, 168, 232, ${(0.8 - pulse * 0.5).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(origin.x, origin.y, 6 + pulse * 10, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#00A8E8';
        ctx.beginPath();
        ctx.arc(origin.x, origin.y, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(origin.x, origin.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      className={`relative w-full h-full ${className}`}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
