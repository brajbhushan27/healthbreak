'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
  RotateCcw,
} from 'lucide-react';

interface LayerSpec {
  id: string;
  step: number;
  name: string;
  shortName: string;
  macro: string;
  description: string;
  width: number;
  height: number;
  assembledY: number;
  explodedY: number;
  zIndex: number;
  side: 'left' | 'right';
}

export interface ExplodedSandwichCardProps {
  onAddToCart: () => void;
}

const LAYERS: LayerSpec[] = [
  {
    id: 'top-bread',
    step: 1,
    name: 'Top Multigrain Sourdough',
    shortName: '24h Sourdough',
    macro: '95 kcal · 4g P',
    description:
      'Wild-fermented multigrain loaf baked at 6 AM, crusted with toasted flax, sesame, and poppy seeds.',
    width: 236,
    height: 60,
    assembledY: 94,
    explodedY: 16,
    zIndex: 60,
    side: 'right',
  },
  {
    id: 'avocado-greens',
    step: 2,
    name: 'Smashed Avocado & Microgreens',
    shortName: 'Avocado & Greens',
    macro: '90 kcal · 2g P',
    description:
      'Hass avocado folded with cold-pressed lime and flaky sea salt, crowned with hydroponic microgreens.',
    width: 244,
    height: 54,
    assembledY: 124,
    explodedY: 72,
    zIndex: 50,
    side: 'left',
  },
  {
    id: 'malai-paneer',
    step: 3,
    name: 'Char-Grilled Malai Paneer',
    shortName: 'Smoked Paneer',
    macro: '185 kcal · 17g P',
    description:
      'Thick-cut malai paneer marinated in hung curd and roasted spices, flame-seared for crisp grill marks.',
    width: 232,
    height: 52,
    assembledY: 150,
    explodedY: 128,
    zIndex: 40,
    side: 'right',
  },
  {
    id: 'tomato-onion',
    step: 4,
    name: 'Heirloom Tomato & Pickled Onion',
    shortName: 'Tomato & Onion',
    macro: '25 kcal · 1g P',
    description:
      'Vine-ripened heirloom tomato slices layered over tangy house-pickled red onion rings.',
    width: 230,
    height: 44,
    assembledY: 174,
    explodedY: 184,
    zIndex: 30,
    side: 'left',
  },
  {
    id: 'mint-yogurt',
    step: 5,
    name: 'Mint Greek Yogurt Emulsion',
    shortName: 'Mint Yogurt',
    macro: '35 kcal · 3g P',
    description:
      'Zero-mayo hung Greek yogurt whisked with fresh garden mint, roasted cumin, and cold-pressed olive oil.',
    width: 222,
    height: 36,
    assembledY: 196,
    explodedY: 232,
    zIndex: 20,
    side: 'right',
  },
  {
    id: 'bottom-bread',
    step: 6,
    name: 'Toasted Sourdough Base',
    shortName: 'Toasted Base',
    macro: '95 kcal · 4g P',
    description:
      'Golden-toasted seeded sourdough base engineered to stay crisp beneath dressings without softening.',
    width: 236,
    height: 54,
    assembledY: 208,
    explodedY: 268,
    zIndex: 10,
    side: 'left',
  },
];

// Deterministic PRNG for consistent artisanal food textures across renders
function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawLayerCanvas(
  canvas: HTMLCanvasElement,
  layerId: string,
  w: number,
  h: number
): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = w * dpr;
  canvas.height = h * dpr;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  if (layerId === 'top-bread' || layerId === 'bottom-bread') {
    const isTop = layerId === 'top-bread';
    const rand = seededRand(isTop ? 107 : 211);
    const padX = 12;
    const bw = w - padX * 2;
    const bh = isTop ? 42 : 36;
    const by = isTop ? 10 : 8;

    // Contact shadow
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    ctx.beginPath();
    ctx.ellipse(w / 2, by + bh + 2, bw * 0.46, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Sourdough silhouette
    ctx.save();
    ctx.beginPath();
    if (isTop) {
      ctx.moveTo(padX, by + bh - 8);
      ctx.quadraticCurveTo(padX - 2, by + 6, padX + 26, by + 2);
      ctx.quadraticCurveTo(w / 2, by - 6, w - padX - 26, by + 2);
      ctx.quadraticCurveTo(w - padX + 2, by + 6, w - padX, by + bh - 8);
      ctx.quadraticCurveTo(w - padX, by + bh, w - padX - 10, by + bh);
      ctx.lineTo(padX + 10, by + bh);
      ctx.quadraticCurveTo(padX, by + bh, padX, by + bh - 8);
    } else {
      drawRoundedRect(ctx, padX, by, bw, bh, 10);
    }
    ctx.closePath();

    // Deep studio-lit crust gradient
    const grad = ctx.createLinearGradient(0, by, 0, by + bh);
    if (isTop) {
      grad.addColorStop(0, '#B07034');
      grad.addColorStop(0.25, '#8F5220');
      grad.addColorStop(0.75, '#6C3A13');
      grad.addColorStop(1, '#4B260B');
    } else {
      grad.addColorStop(0, '#CFA065');
      grad.addColorStop(0.25, '#995E26');
      grad.addColorStop(0.8, '#6B3912');
      grad.addColorStop(1, '#48240A');
    }
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.clip();

    // Subtle artisan flour dusting on top dome
    if (isTop) {
      const flour = ctx.createRadialGradient(w * 0.45, by + 4, 4, w * 0.45, by + 6, bw * 0.4);
      flour.addColorStop(0, 'rgba(248, 238, 218, 0.24)');
      flour.addColorStop(1, 'rgba(248, 238, 218, 0)');
      ctx.fillStyle = flour;
      ctx.fillRect(padX, by, bw, bh * 0.6);
    }

    // Crumb texture pores
    for (let i = 0; i < 60; i++) {
      const px = padX + rand() * bw;
      const py = by + 6 + rand() * (bh - 10);
      const r = 0.7 + rand() * 1.9;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(38, 16, 4, 0.3)' : 'rgba(242, 210, 165, 0.18)';
      ctx.beginPath();
      ctx.ellipse(px, py, r * 1.3, r, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    // Multigrain seeds (flax, sesame, poppy, rolled oats)
    const seedColors = ['#EFE0BD', '#2E1B0E', '#D1A05E', '#18120E', '#E3C38A'];
    for (let i = 0; i < 110; i++) {
      const sx = padX + 5 + rand() * (bw - 10);
      const sy = by + 3 + rand() * (bh - 6);
      const sw = 1.3 + rand() * 2.4;
      const sh = 0.8 + rand() * 1.3;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(rand() * Math.PI);
      ctx.fillStyle = seedColors[Math.floor(rand() * seedColors.length)];
      ctx.beginPath();
      ctx.ellipse(0, 0, sw, sh, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Top rim highlight
    const sheen = ctx.createLinearGradient(0, by, 0, by + 11);
    sheen.addColorStop(0, 'rgba(255, 240, 210, 0.28)');
    sheen.addColorStop(1, 'rgba(255, 240, 210, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(padX, by, bw, 11);
    ctx.restore();
  }

  if (layerId === 'avocado-greens') {
    const rand = seededRand(311);

    // Smashed Hass avocado body
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(22, 33);
    ctx.quadraticCurveTo(60, 19, 122, 21);
    ctx.quadraticCurveTo(184, 19, 222, 33);
    ctx.quadraticCurveTo(230, 43, 210, 45);
    ctx.lineTo(34, 45);
    ctx.quadraticCurveTo(14, 43, 22, 33);
    ctx.closePath();

    const avoGrad = ctx.createLinearGradient(0, 19, 0, 45);
    avoGrad.addColorStop(0, '#AECB56');
    avoGrad.addColorStop(0.55, '#7CA531');
    avoGrad.addColorStop(1, '#4C6E1B');
    ctx.fillStyle = avoGrad;
    ctx.fill();

    // Sea salt & cracked black pepper flecks
    for (let i = 0; i < 34; i++) {
      ctx.fillStyle = rand() > 0.28 ? 'rgba(232, 245, 185, 0.42)' : 'rgba(20, 22, 18, 0.65)';
      ctx.beginPath();
      ctx.arc(32 + rand() * 180, 25 + rand() * 15, rand() > 0.28 ? 2 : 0.85, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Layered botanical microgreens
    const leafColors = ['#266B2B', '#388E3C', '#55A859', '#174E1C', '#689F38'];
    for (let i = 0; i < 24; i++) {
      const lx = 20 + (i / 23) * (w - 40) + (rand() - 0.5) * 9;
      const ly = 15 + rand() * 17;
      const rx = 9.5 + rand() * 8.5;
      const ry = 4.5 + rand() * 4;
      const angle = (rand() - 0.5) * 1.05;

      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(angle);

      const lGrad = ctx.createRadialGradient(-rx * 0.25, -ry * 0.25, 1, 0, 0, rx);
      lGrad.addColorStop(0, '#9FD863');
      lGrad.addColorStop(0.45, leafColors[Math.floor(rand() * leafColors.length)]);
      lGrad.addColorStop(1, '#123A16');
      ctx.fillStyle = lGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(235, 255, 200, 0.28)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.68, 0);
      ctx.lineTo(rx * 0.68, 0);
      ctx.stroke();
      ctx.restore();
    }
  }

  if (layerId === 'malai-paneer') {
    const rand = seededRand(409);
    const slabs = [
      { x: 18, y: 11, sw: 98, sh: 31, rot: -0.024 },
      { x: 114, y: 9, sw: 100, sh: 33, rot: 0.018 },
    ];

    slabs.forEach((slab) => {
      ctx.save();
      ctx.translate(slab.x + slab.sw / 2, slab.y + slab.sh / 2);
      ctx.rotate(slab.rot);

      // Soft shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      drawRoundedRect(ctx, -slab.sw / 2 + 2, -slab.sh / 2 + 4, slab.sw, slab.sh, 7);
      ctx.fill();

      // Tandoori seared paneer slab
      drawRoundedRect(ctx, -slab.sw / 2, -slab.sh / 2, slab.sw, slab.sh, 7);
      const pGrad = ctx.createLinearGradient(0, -slab.sh / 2, 0, slab.sh / 2);
      pGrad.addColorStop(0, '#EBAE5C');
      pGrad.addColorStop(0.3, '#D97B2B');
      pGrad.addColorStop(0.75, '#B65016');
      pGrad.addColorStop(1, '#8A330B');
      ctx.fillStyle = pGrad;
      ctx.fill();
      ctx.clip();

      // Top light catch
      ctx.fillStyle = 'rgba(255, 244, 220, 0.36)';
      ctx.fillRect(-slab.sw / 2, -slab.sh / 2, slab.sw, 4.5);

      // Deep char-grill marks
      ctx.strokeStyle = 'rgba(42, 14, 4, 0.76)';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      for (let g = -slab.sw / 2 + 12; g < slab.sw / 2; g += 21) {
        ctx.beginPath();
        ctx.moveTo(g, -slab.sh / 2 - 2);
        ctx.lineTo(g + 11, slab.sh / 2 + 2);
        ctx.stroke();
      }

      // Spice & roasted kasuri methi flecks
      for (let i = 0; i < 32; i++) {
        ctx.fillStyle = rand() > 0.35 ? 'rgba(115, 22, 8, 0.5)' : 'rgba(54, 105, 36, 0.55)';
        ctx.beginPath();
        ctx.arc(
          (rand() - 0.5) * slab.sw,
          (rand() - 0.5) * slab.sh,
          0.8 + rand() * 1.1,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.restore();
    });
  }

  if (layerId === 'tomato-onion') {
    // Pickled red onion rings
    const onionPositions = [66, 118, 170];
    onionPositions.forEach((ox, idx) => {
      ctx.save();
      ctx.translate(ox, 29 + (idx % 2 === 0 ? 1 : -1));
      ctx.strokeStyle = '#7A1142';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 31, 7, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#D65C97';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, 0, 26, 5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Two vine-ripened heirloom tomato slices
    const tomatoes = [
      { x: 72, y: 18, rx: 50, ry: 11.5 },
      { x: 158, y: 20, rx: 50, ry: 11.5 },
    ];
    tomatoes.forEach((t) => {
      ctx.save();
      ctx.translate(t.x, t.y);

      ctx.fillStyle = '#920F0F';
      ctx.beginPath();
      ctx.ellipse(0, 3.8, t.rx, t.ry, 0, 0, Math.PI * 2);
      ctx.fill();

      const tGrad = ctx.createRadialGradient(-10, -4, 4, 0, 0, t.rx);
      tGrad.addColorStop(0, '#F04E34');
      tGrad.addColorStop(0.65, '#C81B1B');
      tGrad.addColorStop(1, '#880C0C');
      ctx.fillStyle = tGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, t.rx, t.ry, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glossy studio highlight
      ctx.fillStyle = 'rgba(255, 224, 214, 0.36)';
      ctx.beginPath();
      ctx.ellipse(-14, -4, 17, 2.8, -0.1, 0, Math.PI * 2);
      ctx.fill();

      // Fine seeds
      ctx.fillStyle = '#F7DC94';
      for (let s = -20; s <= 20; s += 10) {
        ctx.beginPath();
        ctx.ellipse(s, 1, 2, 0.9, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  if (layerId === 'mint-yogurt') {
    const rand = seededRand(509);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(22, 17);
    ctx.bezierCurveTo(60, 7, 162, 7, 200, 17);
    ctx.bezierCurveTo(210, 21, 202, 27, 184, 26);
    ctx.bezierCurveTo(160, 25, 150, 32, 142, 31);
    ctx.bezierCurveTo(134, 30, 130, 25, 111, 26);
    ctx.bezierCurveTo(94, 27, 88, 34, 80, 33);
    ctx.bezierCurveTo(72, 32, 68, 25, 38, 26);
    ctx.bezierCurveTo(18, 26, 14, 21, 22, 17);
    ctx.closePath();

    const yGrad = ctx.createLinearGradient(0, 9, 0, 33);
    yGrad.addColorStop(0, '#F3F9E8');
    yGrad.addColorStop(0.55, '#D7EBC4');
    yGrad.addColorStop(1, '#B1D294');
    ctx.fillStyle = yGrad;
    ctx.fill();

    // Fresh chopped garden mint flecks
    for (let i = 0; i < 38; i++) {
      ctx.fillStyle = rand() > 0.4 ? '#236927' : '#3E9142';
      ctx.beginPath();
      ctx.ellipse(
        30 + rand() * 162,
        13 + rand() * 13,
        1.5 + rand() * 1.2,
        0.85,
        rand() * Math.PI,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
    ctx.beginPath();
    ctx.ellipse(92, 14, 40, 3, -0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export default function ExplodedSandwichCard({ onAddToCart }: ExplodedSandwichCardProps) {
  const [step, setStep] = useState<number>(0); // 0 = assembled, 1..6 = sequential separation
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const canvasRefs = useRef<Record<string, HTMLCanvasElement | null>>({});

  useEffect(() => {
    LAYERS.forEach((layer) => {
      const el = canvasRefs.current[layer.id];
      if (el) {
        drawLayerCanvas(el, layer.id, layer.width, layer.height);
      }
    });
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= LAYERS.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handlePlayToggle = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (step >= LAYERS.length) {
      setStep(0);
      window.setTimeout(() => setStep(1), 140);
    } else if (step === 0) {
      setStep(1);
    }
    setIsPlaying(true);
  }, [isPlaying, step]);

  const handleNext = () => {
    setIsPlaying(false);
    setStep((prev) => Math.min(LAYERS.length, prev + 1));
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setStep((prev) => Math.max(0, prev - 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStep(0);
    setSelectedId(null);
  };

  const activeLayer =
    LAYERS.find((l) => l.id === selectedId) ?? (step > 0 ? LAYERS[step - 1] : null);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#0E1F18]/15 bg-[#0E1F18] p-6 text-[#F6F4EE] shadow-2xl shadow-[#0E1F18]/25 sm:p-7">
      {/* Subtle studio overhead radial light */}
      <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-[#B4E35B]/[0.07] blur-3xl" />

      {/* Top Editorial Header */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B4E35B]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B4E35B]">
            Anatomy of a Signature
          </span>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-white/55">
          {step === 0 ? '00 / 06' : `0${step} / 0${LAYERS.length}`}
        </span>
      </div>

      {/* Minimal 6-Step Progress Rail */}
      <div className="relative z-10 mt-3.5 grid grid-cols-6 gap-1.5">
        {LAYERS.map((layer) => {
          const isLit = step >= layer.step;
          const isFocused = activeLayer?.id === layer.id;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStep(layer.step);
                setSelectedId(layer.id);
              }}
              aria-label={`Jump to layer ${layer.step}: ${layer.name}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                isFocused
                  ? 'bg-[#B4E35B]'
                  : isLit
                  ? 'bg-[#B4E35B]/45'
                  : 'bg-white/12 hover:bg-white/25'
              }`}
            />
          );
        })}
      </div>

      {/* Interactive Exploded Sandwich Stage */}
      <div className="relative mx-auto my-3 h-[348px] w-full max-w-[440px] select-none">
        {/* Matte Slate Serving Board */}
        <div
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-lg border border-white/10 transition-all duration-700"
          style={{
            top: step === 0 ? 258 : 322,
            width: 264,
            height: 12,
            background:
              'linear-gradient(180deg, #27322D 0%, #17201C 60%, #0D1310 100%)',
            boxShadow: '0 16px 32px rgba(0, 0, 0, 0.55)',
          }}
        />

        {/* Sandwich Layers */}
        {LAYERS.map((layer) => {
          const isSeparated = step >= layer.step;
          const isSelected = selectedId === layer.id;
          const topPos = isSeparated ? layer.explodedY : layer.assembledY;

          return (
            <div
              key={layer.id}
              onClick={() =>
                setSelectedId((prev) => (prev === layer.id ? null : layer.id))
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId((prev) => (prev === layer.id ? null : layer.id));
                }
              }}
              aria-label={`Inspect ${layer.name}`}
              style={{
                top: `${topPos}px`,
                zIndex: isSelected ? 80 : layer.zIndex,
                transition:
                  'top 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 300ms ease',
              }}
              className={`group absolute left-1/2 -translate-x-1/2 cursor-pointer focus:outline-none ${
                isSelected ? 'scale-[1.05]' : 'hover:scale-[1.025]'
              }`}
            >
              <canvas
                ref={(el) => {
                  canvasRefs.current[layer.id] = el;
                }}
                style={{
                  width: `${layer.width}px`,
                  height: `${layer.height}px`,
                  filter: isSelected
                    ? 'drop-shadow(0 0 14px rgba(180, 227, 91, 0.45))'
                    : 'drop-shadow(0 10px 14px rgba(0, 0, 0, 0.42))',
                }}
                className="block"
              />

              {/* Architectural Leader-Line Callout */}
              <div
                className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 items-center gap-1.5 transition-all duration-500 sm:flex ${
                  layer.side === 'right'
                    ? 'left-[calc(100%-10px)]'
                    : 'right-[calc(100%-10px)] flex-row-reverse'
                } ${
                  isSeparated
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-2 opacity-0'
                }`}
              >
                <span className="h-1 w-1 shrink-0 rounded-full bg-[#B4E35B]" />
                <span className="h-px w-4 shrink-0 bg-[#B4E35B]/50" />
                <span
                  className={`whitespace-nowrap rounded-md border px-2 py-0.5 text-[10px] font-medium tracking-wide backdrop-blur-md transition-colors ${
                    isSelected
                      ? 'border-[#B4E35B] bg-[#B4E35B] font-semibold text-[#0E1F18]'
                      : 'border-white/12 bg-[#0E1F18]/90 text-white/85'
                  }`}
                >
                  {layer.shortName}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Layer Specification Box */}
      <div className="relative z-10 mb-4 min-h-[68px] rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
        {activeLayer ? (
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-tight text-[#B4E35B]">
                0{activeLayer.step} · {activeLayer.name}
              </p>
              <span className="shrink-0 rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] tabular-nums text-white/80">
                {activeLayer.macro}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-white/65">
              {activeLayer.description}
            </p>
          </div>
        ) : (
          <div className="flex h-full items-center text-[11px] leading-relaxed text-white/60">
            Press <span className="mx-1 font-semibold text-white/90">Deconstruct</span> to
            separate each layer, or select any ingredient to inspect its macros.
          </div>
        )}
      </div>

      {/* Refined Playback Controls */}
      <div className="relative z-10 mb-5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handlePlayToggle}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F6F4EE] transition hover:bg-white/15 active:scale-[0.98]"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 text-[#B4E35B]" /> Pause
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-[#B4E35B]" />{' '}
              {step === LAYERS.length ? 'Replay Sequence' : 'Deconstruct Layers'}
            </>
          )}
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            disabled={step === 0}
            aria-label="Previous layer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-transparent text-white/85 transition hover:border-white/30 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={step === LAYERS.length}
            aria-label="Next layer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-transparent text-white/85 transition hover:border-white/30 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={step === 0 && !selectedId}
            aria-label="Reset sandwich"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-transparent text-white/85 transition hover:border-white/30 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Product Footer + Add to Bag */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
        <div>
          <p className="text-sm font-semibold tracking-tight text-[#F6F4EE]">
            Smoked Paneer Tikka Melt
          </p>
          <p className="mt-0.5 text-[11px] tabular-nums text-white/55">
            485 kcal · 29g Protein · 34g Carbs
          </p>
        </div>
        <button
          type="button"
          onClick={onAddToCart}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#B4E35B] px-4 py-2 text-xs font-bold tabular-nums text-[#0E1F18] transition hover:bg-[#c5ee74] active:scale-95"
        >
          <Plus className="h-3.5 w-3.5" />
          Add ₹249
        </button>
      </div>
    </div>
  );
}