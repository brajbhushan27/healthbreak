'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SCROLL_DISTANCE = 2200;
/** The px offsets below are for a 600px-wide sandwich and scale with it. */
const REFERENCE_WIDTH = 600;

interface Layer {
  id: string;
  src: string;
  /** Moves the ingredient inside its transparent frame so the closed stack lines up (% of image). */
  align: string;
  /** Centre of the ingredient in the closed sandwich, as a fraction of sandwich width. */
  restY: number;
  explode: { y: number; rotate: number; scale: number };
  callout: { side: 'left' | 'right'; title: string; body: string; at: number };
}

// Bottom to top, which is also the paint order.
const LAYERS: Layer[] = [
  {
    id: 'base',
    src: '/17660696797902808126.png',
    align: 'translate(-3.7%, 37%)',
    restY: 0.085,
    explode: { y: 200, rotate: -1.5, scale: 1 },
    callout: { side: 'right', title: 'Toasted Base', body: 'Butter-grilled artisanal bottom slice', at: 0.84 },
  },
  {
    id: 'lettuce',
    src: '/layer-lettuce.png',
    align: 'translate(-1.3%, -10.4%)',
    restY: 0.035,
    explode: { y: 90, rotate: 2, scale: 1 },
    callout: { side: 'left', title: 'Crisp Leaf Lettuce', body: 'Ruffled green leaf lettuce', at: 0.73 },
  },
  {
    id: 'tomato',
    src: '/uploaded_file_5d00ab_5.png',
    align: 'translate(-0.9%, -6.6%)',
    restY: 0.005,
    explode: { y: -20, rotate: -1, scale: 1 },
    callout: { side: 'right', title: 'Vine-Ripened Tomato & Red Onion', body: 'Fresh produce, sliced to order', at: 0.54 },
  },
  {
    id: 'ham',
    src: '/file_data_c0e281_1.png',
    align: 'translate(-0.6%, -2.3%)',
    restY: -0.03,
    explode: { y: -140, rotate: 1.5, scale: 1 },
    callout: { side: 'left', title: 'Aged Cheddar & Smoked Ham', body: 'Melted cheddar, premium ham, fresh parsley', at: 0.35 },
  },
  {
    id: 'top',
    src: '/layer-bread-top.png',
    align: 'translate(-1.1%, -36%)',
    restY: -0.085,
    explode: { y: -280, rotate: -3, scale: 1.04 },
    callout: { side: 'right', title: 'Artisan Sourdough', body: 'Grilled over open flame', at: 0.16 },
  },
];

const ORIGIN_NOTES = [
  { title: '72-Hour Fermented Sourdough', body: 'Slow, wild and never rushed' },
  { title: 'House-Smoked Meats', body: 'Smoked in our own kitchen' },
  { title: 'Locally Sourced Farm Produce', body: 'From growers around Agra' },
];

/** Corners of the bread, in the guide SVG's units (1000 = sandwich width). */
const GUIDES = [
  { x: -395, top: -75, bottom: 45 },
  { x: 30, top: 0, bottom: 165 },
  { x: 395, top: -65, bottom: 80 },
];

export interface SandwichHeroProps {
  preOrderHref: string;
}

export default function SandwichHero({ preOrderHref }: SandwichHeroProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const q = gsap.utils.selector(section);
      const stage = q('[data-stage]')[0] as HTMLElement;
      const mm = gsap.matchMedia();

      // Reduced motion: no pin and no scrub. The closed sandwich, headline and CTA are simply there.
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(stage, { yPercent: 14 });
        gsap.set(q('[data-cta]'), { autoAlpha: 1 });
        gsap.set(q('[data-cue]'), { autoAlpha: 0 });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const px = (value: number) => () => (value / REFERENCE_WIDTH) * stage.offsetWidth;

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: `+=${SCROLL_DISTANCE}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Headline leaves first
        tl.fromTo(q('[data-headline]'), { y: 0, autoAlpha: 1 }, { y: () => -window.innerHeight * 0.14, autoAlpha: 0, duration: 0.16, ease: 'power1.in' }, 0.01);
        tl.fromTo(q('[data-cue]'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.05 }, 0.01);

        // Camera pulls back while the sandwich opens
        const open = { duration: 0.92, ease: 'sine.inOut' };
        tl.fromTo(stage, { y: () => window.innerHeight * 0.115, scale: 1.24 }, { y: px(36), scale: 1, duration: 0.5, ease: 'sine.inOut' }, 0);
        tl.fromTo(q('[data-glow]'), { opacity: 0.45, scale: 0.8 }, { opacity: 1, scale: 1.25, ...open }, 0);

        LAYERS.forEach(({ id, explode, callout }) => {
          tl.fromTo(q(`[data-layer="${id}"]`), { y: 0, rotate: 0, scale: 1 }, { y: px(explode.y), rotate: explode.rotate, scale: explode.scale, ...open }, 0);
          // Callouts ride along with their layer so the dot never leaves the ingredient
          tl.fromTo(q(`[data-callout="${id}"]`), { y: 0 }, { y: px(explode.y), ...open }, 0);
          tl.fromTo(q(`[data-dot="${id}"]`), { scale: 0 }, { scale: 1, duration: 0.03, ease: 'back.out(3)' }, callout.at);
          tl.fromTo(q(`[data-leader="${id}"]`), { scaleX: 0 }, { scaleX: 1, duration: 0.05 }, callout.at + 0.02);
          tl.fromTo(q(`[data-text="${id}"]`), { autoAlpha: 0, x: callout.side === 'left' ? 16 : -16 }, { autoAlpha: 1, x: 0, duration: 0.06 }, callout.at + 0.05);
        });

        // Small screens show one caption at a time
        const captions = [...LAYERS].reverse();
        captions.forEach(({ id, callout }, i) => {
          const until = captions[i + 1]?.callout.at ?? 0.93;
          tl.fromTo(q(`[data-caption="${id}"]`), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.03 }, callout.at);
          tl.to(q(`[data-caption="${id}"]`), { autoAlpha: 0, y: -14, duration: 0.02 }, until - 0.025);
        });

        // Guide lines stretch between the two slices
        const toGuide = 1000 / REFERENCE_WIDTH;
        tl.fromTo(q('[data-guides]'), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.12);
        GUIDES.forEach((g, i) => {
          tl.fromTo(q(`[data-guide="${i}"]`), { attr: { y1: g.top, y2: g.bottom } }, { attr: { y1: g.top - 280 * toGuide, y2: g.bottom + 200 * toGuide }, ...open }, 0);
        });

        tl.fromTo(q('[data-note]'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.05, stagger: 0.035 }, 0.8);
        tl.fromTo(q('[data-cta]'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.92);
        tl.to({}, { duration: 0.02 }, 0.98);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="top" aria-label="The signature panini" className="relative h-svh min-h-[560px] overflow-hidden bg-black">
      {/* Layer 1: studio */}
      <Image src="/REFF81A005.jpg" alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black via-black/80 to-transparent" />

      {/* Headline sits behind the sandwich */}
      <h1
        data-headline
        className="absolute inset-x-0 top-[13svh] text-center font-display text-[min(17.5vw,12.5svh)] font-bold uppercase leading-[0.88] tracking-[-0.02em] md:top-[11svh] md:whitespace-nowrap md:text-[min(10.6vw,20svh)]"
      >
        <span className="block md:inline">The Art </span>
        <span className="block md:inline">of the </span>
        <span className="block text-zest">Panini</span>
      </h1>

      <div className="absolute inset-0 flex items-center justify-center">
        <div data-stage className="sandwich-stage relative aspect-[1312/736] will-change-transform">
          <div
            data-glow
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(185,226,96,0.2),transparent)]"
          />

          <svg data-guides aria-hidden="true" viewBox="-500 -280 1000 560" className="absolute inset-0 h-full w-full overflow-visible opacity-0">
            {GUIDES.map((g, i) => (
              <line key={g.x} data-guide={i} x1={g.x} x2={g.x} y1={g.top} y2={g.bottom} stroke="#b9e260" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="7 10" />
            ))}
          </svg>

          {LAYERS.map((layer, i) => (
            <div key={layer.id} data-layer={layer.id} style={{ zIndex: i + 1 }} className="absolute inset-0 will-change-transform">
              <Image
                src={layer.src}
                alt=""
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 768px) 95vw, 820px"
                style={{ transform: layer.align }}
                className="object-contain drop-shadow-[0_14px_16px_rgba(0,0,0,0.55)]"
              />
            </div>
          ))}

          {/* Callouts, desktop */}
          {LAYERS.map(({ id, restY, callout }) => (
            <div
              key={id}
              data-callout={id}
              style={{ top: `calc(50% + var(--w) * ${restY})`, zIndex: 10 }}
              className={`absolute hidden h-0 items-center lg:flex ${callout.side === 'right' ? 'left-[89%]' : 'right-[89%] flex-row-reverse'}`}
            >
              <span data-dot={id} className="h-2.5 w-2.5 shrink-0 scale-0 rounded-full bg-zest shadow-[0_0_14px_4px_rgba(185,226,96,0.55)]" />
              <span data-leader={id} className={`h-px w-[clamp(28px,5vw,84px)] shrink-0 scale-x-0 bg-zest/70 ${callout.side === 'right' ? 'origin-left' : 'origin-right'}`} />
              <div data-text={id} className={`invisible w-[clamp(150px,17vw,250px)] shrink-0 ${callout.side === 'right' ? 'pl-4' : 'pr-4 text-right'}`}>
                <p className="font-display text-[clamp(1.15rem,1.7vw,1.6rem)] font-semibold leading-[1.1]">{callout.title}</p>
                <p className="mt-1.5 text-sm leading-snug text-ash">{callout.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Captions, phones and tablets */}
      <div className="absolute inset-x-6 bottom-[7svh] h-24 text-center lg:hidden">
        {LAYERS.map(({ id, callout }) => (
          <div key={id} data-caption={id} className="invisible absolute inset-0">
            <p className="font-display text-2xl font-semibold leading-tight">{callout.title}</p>
            <p className="mt-1.5 text-ash">{callout.body}</p>
          </div>
        ))}
      </div>

      {/* Origin notes */}
      <ul className="absolute bottom-10 left-10 hidden w-60 space-y-3.5 xl:block 2xl:left-16">
        {ORIGIN_NOTES.map((note) => (
          <li key={note.title} data-note className="invisible border-l border-zest pl-4">
            <p className="text-sm font-semibold leading-snug">{note.title}</p>
            <p className="text-sm text-ash">{note.body}</p>
          </li>
        ))}
      </ul>

      <div data-cta className="invisible absolute inset-x-6 bottom-[4svh] z-20 flex flex-col items-center justify-center gap-4 text-center lg:flex-row lg:gap-7">
        <p className="font-display text-xl font-semibold leading-tight sm:text-2xl lg:text-left lg:text-[1.35rem]">
          Deconstructed Perfection.
          <span className="block text-zest">Freshly Assembled Daily.</span>
        </p>
        <a
          href={preOrderHref}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 bg-zest px-8 py-4 font-semibold text-black transition-colors hover:bg-sun"
        >
          Pre-Order Now
        </a>
      </div>

      <div data-cue aria-hidden="true" className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-sm text-ivory/85">
        Scroll to take it apart
        <span className="flex h-9 w-[22px] justify-center rounded-full border border-ivory/60 pt-1.5">
          <span className="scroll-cue h-2 w-[3px] rounded-full bg-zest" />
        </span>
      </div>
    </section>
  );
}
