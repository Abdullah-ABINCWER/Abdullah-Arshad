import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

export function ContourFlowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const prefersReduced = useReducedMotion();
  const [lineCount, setLineCount] = useState(14);
  const [amplitude, setAmplitude] = useState(28);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      // Deep evergreen canvas background
      ctx.fillStyle = '#102820';
      ctx.fillRect(0, 0, width, height);

      // Subtle golden sunlight radial glow following pointer
      const glowX = pointerRef.current.x * width;
      const glowY = pointerRef.current.y * height;
      const glow = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, width * 0.45);
      glow.addColorStop(0, 'rgba(198, 164, 93, 0.16)');
      glow.addColorStop(0.6, 'rgba(23, 61, 50, 0.12)');
      glow.addColorStop(1, 'rgba(16, 40, 32, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < lineCount; i++) {
        const progress = i / Math.max(1, lineCount - 1);
        const baseY = height * (0.15 + progress * 0.72);
        const isGolden = i === Math.floor(lineCount * 0.45);

        ctx.beginPath();
        ctx.lineWidth = isGolden ? 1.5 : 1;
        ctx.strokeStyle = isGolden
          ? 'rgba(198, 164, 93, 0.78)'
          : `rgba(166, 180, 155, ${0.18 + progress * 0.34})`;

        const steps = 64;
        for (let s = 0; s <= steps; s++) {
          const nx = s / steps;
          const x = nx * width;
          const dx = nx - pointerRef.current.x;
          const dy = baseY / height - pointerRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const pointerLift = Math.exp(-dist * 5.2) * (pointerRef.current.active ? 22 : 8);

          const wave =
            Math.sin(nx * 4.2 + time * 0.7 + i * 0.45) * amplitude * 0.55 +
            Math.cos(nx * 2.1 - time * 0.4 + i * 0.28) * amplitude * 0.45 -
            pointerLift;

          const y = baseY + wave;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (!prefersReduced) {
        time += 0.016;
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [amplitude, lineCount, prefersReduced]);

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-lg border border-[#2B4B3F] bg-[#102820]">
        <canvas
          ref={canvasRef}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            pointerRef.current = {
              x: (e.clientX - rect.left) / rect.width,
              y: (e.clientY - rect.top) / rect.height,
              active: true,
            };
          }}
          onPointerLeave={() => {
            pointerRef.current.active = false;
          }}
          aria-label="Interactive topographic contour wave field"
          className="w-full h-64 sm:h-72 block cursor-crosshair"
        />
        <div className="px-4 py-2.5 border-t border-[#1E3F33] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A6B49B]">
          <span>Move cursor across field to bend elevation contours</span>
          <span className="font-mono tabular-nums">
            {lineCount} Isolines · {amplitude}px Relief
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#EAE6DA] border border-[#DEDCCF] rounded-lg p-4">
        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium text-[#242923]">
            <span>Contour Density</span>
            <span className="font-mono tabular-nums text-[#525A4E]">{lineCount}</span>
          </span>
          <input
            type="range"
            min={6}
            max={24}
            value={lineCount}
            onChange={(e) => setLineCount(Number(e.target.value))}
            className="w-full accent-[#173D32]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs font-medium text-[#242923]">
            <span>Wave Relief</span>
            <span className="font-mono tabular-nums text-[#525A4E]">{amplitude}px</span>
          </span>
          <input
            type="range"
            min={8}
            max={52}
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
            className="w-full accent-[#173D32]"
          />
        </label>
      </div>
    </div>
  );
}

export function BotanicalLatticeStudy() {
  const [angleDeg, setAngleDeg] = useState(137.5);
  const [nodeCount, setNodeCount] = useState(140);

  const nodes = useMemo(() => {
    const angleRad = (angleDeg * Math.PI) / 180;
    return Array.from({ length: nodeCount }, (_, idx) => {
      const radius = 9.2 * Math.sqrt(idx + 1);
      const theta = idx * angleRad;
      const x = 160 + radius * Math.cos(theta);
      const y = 160 + radius * Math.sin(theta);
      const size = 1.6 + (idx / nodeCount) * 2.2;
      const isHighlight = idx % 8 === 0;
      return { x, y, size, isHighlight, idx };
    });
  }, [angleDeg, nodeCount]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-center gap-6 bg-[#102820] border border-[#2B4B3F] rounded-lg p-6">
        <svg
          viewBox="0 0 320 320"
          className="w-56 h-56 sm:w-64 sm:h-64 shrink-0"
          role="img"
          aria-label="Phyllotaxis golden angle botanical spiral simulation"
        >
          <circle
            cx="160"
            cy="160"
            r="142"
            fill="none"
            stroke="rgba(166,180,155,0.18)"
            strokeWidth="1"
          />
          {nodes.map((node) => (
            <circle
              key={node.idx}
              cx={node.x.toFixed(2)}
              cy={node.y.toFixed(2)}
              r={node.size.toFixed(2)}
              fill={node.isHighlight ? '#C6A45D' : '#A6B49B'}
              fillOpacity={node.isHighlight ? 0.92 : 0.65}
            />
          ))}
        </svg>

        <div className="flex-1 w-full space-y-5 text-[#F4F1E8]">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#C6A45D] tabular-nums">
              θ = {angleDeg.toFixed(1)}° · n = {nodeCount}
            </p>
            <p className="text-sm leading-relaxed text-[#DEDCCF]">
              Adjust the divergence angle away from the golden angle (137.5°) to observe how radial symmetry collapses or forms Fibonacci spiral families.
            </p>
          </div>

          <label className="block space-y-1.5">
            <span className="flex items-center justify-between text-xs text-[#A6B49B]">
              <span>Divergence Angle</span>
              <span className="font-mono tabular-nums">{angleDeg.toFixed(1)}°</span>
            </span>
            <input
              type="range"
              min={130}
              max={145}
              step={0.1}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-[#C6A45D]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="flex items-center justify-between text-xs text-[#A6B49B]">
              <span>Seed Nodes</span>
              <span className="font-mono tabular-nums">{nodeCount}</span>
            </span>
            <input
              type="range"
              min={40}
              max={220}
              step={5}
              value={nodeCount}
              onChange={(e) => setNodeCount(Number(e.target.value))}
              className="w-full accent-[#C6A45D]"
            />
          </label>

          <button
            type="button"
            onClick={() => {
              setAngleDeg(137.5);
              setNodeCount(140);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F4F1E8] border border-[#2F5345] rounded-md hover:bg-[#173D32] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw size={13} />
            <span>Reset to Golden Angle (137.5°)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
