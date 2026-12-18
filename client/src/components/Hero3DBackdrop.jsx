import { useEffect, useRef } from 'react';

const PHI = (1 + Math.sqrt(5)) / 2;

const RAW_VERTICES = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const FACES = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

const EDGES = (() => {
  const seen = new Set();
  const list = [];
  FACES.forEach(([a, b, c]) => {
    [
      [a, b],
      [b, c],
      [c, a],
    ].forEach(([u, v]) => {
      const key = u < v ? `${u}-${v}` : `${v}-${u}`;
      if (!seen.has(key)) {
        seen.add(key);
        list.push([u, v]);
      }
    });
  });
  return list;
})();

const PALETTE = ['#de0d40', '#504ed8', '#ffc201'];

/**
 * Lightweight 3D perspective canvas rendering a faceted geometric prism
 * and depth-sorted orbital particles tailored to the brand palette.
 */
const Hero3DBackdrop = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let animId = 0;
    let isVisible = true;

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };

    const particles = Array.from({ length: 42 }, (_, i) => {
      const angle = (i / 42) * Math.PI * 2;
      const radius = 160 + (i % 5) * 48;
      return {
        x: Math.cos(angle) * radius,
        y: ((i % 7) - 3) * 45,
        z: Math.sin(angle) * radius,
        size: 1.6 + (i % 3) * 0.9,
        color: PALETTE[i % PALETTE.length],
        speed: 0.002 + (i % 4) * 0.0008,
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.65;
      pointer.ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.45;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let rotY = 0.4;
    let rotX = 0.25;

    const rotatePoint = (x, y, z, rx, ry) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      return [x1, y2, z2];
    };

    const drawFrame = () => {
      if (isVisible && !document.hidden) {
        ctx.clearRect(0, 0, width, height);

        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;

        if (!reducedMotion) {
          rotY += 0.0035;
          rotX += 0.0018;
        }

        const rx = rotX + pointer.y;
        const ry = rotY + pointer.x;

        const cx = width * (width >= 1024 ? 0.36 : 0.5);
        const cy = height * 0.46;
        const fov = 560;
        const crystalRadius = Math.min(width, height) * (width >= 1024 ? 0.21 : 0.26);

        // Project orbital particles with depth sorting
        const projectedParticles = particles.map((p) => {
          if (!reducedMotion) {
            const c = Math.cos(p.speed);
            const s = Math.sin(p.speed);
            const nx = p.x * c - p.z * s;
            const nz = p.x * s + p.z * c;
            p.x = nx;
            p.z = nz;
          }
          const [px, py, pz] = rotatePoint(p.x, p.y, p.z, pointer.y * 0.5, pointer.x * 0.5);
          const scale = fov / (fov + pz + 320);
          return {
            sx: cx + px * scale,
            sy: cy + py * scale,
            z: pz,
            r: p.size * scale,
            alpha: Math.min(0.65, Math.max(0.12, scale * 0.55)),
            color: p.color,
          };
        });

        projectedParticles.sort((a, b) => b.z - a.z);

        // Draw back particles
        for (const pt of projectedParticles) {
          if (pt.z < 0) continue;
          ctx.globalAlpha = pt.alpha;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, pt.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Transform icosahedron vertices
        const transformed = RAW_VERTICES.map(([vx, vy, vz]) => {
          const [rxp, ryp, rzp] = rotatePoint(
            vx * crystalRadius,
            vy * crystalRadius,
            vz * crystalRadius,
            rx,
            ry
          );
          const scale = fov / (fov + rzp + 300);
          return {
            x: cx + rxp * scale,
            y: cy + ryp * scale,
            z: rzp,
          };
        });

        // Draw subtle translucent crystal facets
        const sortedFaces = FACES.map((face, idx) => {
          const avgZ = (transformed[face[0]].z + transformed[face[1]].z + transformed[face[2]].z) / 3;
          return { face, avgZ, idx };
        }).sort((a, b) => b.avgZ - a.avgZ);

        for (const { face, avgZ, idx } of sortedFaces) {
          const p0 = transformed[face[0]];
          const p1 = transformed[face[1]];
          const p2 = transformed[face[2]];
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.closePath();
          const depthFactor = Math.max(0, Math.min(1, 0.5 - avgZ / (crystalRadius * 2)));
          ctx.globalAlpha = 0.025 + depthFactor * 0.045;
          ctx.fillStyle = PALETTE[idx % PALETTE.length];
          ctx.fill();
        }

        // Draw crisp glowing edges
        for (let i = 0; i < EDGES.length; i += 1) {
          const [u, v] = EDGES[i];
          const a = transformed[u];
          const b = transformed[v];
          const avgZ = (a.z + b.z) / 2;
          const front = Math.max(0.15, Math.min(1, 0.65 - avgZ / (crystalRadius * 2)));

          ctx.globalAlpha = front * 0.32;
          ctx.strokeStyle = i % 3 === 0 ? '#de0d40' : i % 3 === 1 ? '#504ed8' : '#ffc201';
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // Draw vertex nodes
        for (let i = 0; i < transformed.length; i += 1) {
          const v = transformed[i];
          const front = Math.max(0.2, Math.min(1, 0.7 - v.z / (crystalRadius * 2)));
          ctx.globalAlpha = front * 0.65;
          ctx.fillStyle = PALETTE[i % PALETTE.length];
          ctx.beginPath();
          ctx.arc(v.x, v.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw front particles
        for (const pt of projectedParticles) {
          if (pt.z >= 0) continue;
          ctx.globalAlpha = pt.alpha;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, pt.r, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 1;
      }

      if (!reducedMotion) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80"
    />
  );
};

export default Hero3DBackdrop;
