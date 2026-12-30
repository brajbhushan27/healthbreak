'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface CraftStep {
  title: string;
  body: string;
  image: string;
  /** Vertical shift that centres the ingredient inside its transparent frame. */
  shift: string;
}

/** Viewport height at which the glowing line's tip travels. */
const TIP = '62%';

export default function CraftTimeline({ steps }: { steps: CraftStep[] }) {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const list = root.current;
      if (!list) return;
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          list.querySelector('[data-progress]'),
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: `top ${TIP}`, end: `bottom ${TIP}`, scrub: 0.4 } }
        );

        gsap.utils.toArray<HTMLElement>('[data-step]', list).forEach((step) => {
          gsap.from(step.querySelectorAll('[data-rise]'), {
            autoAlpha: 0,
            y: 44,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: { trigger: step, start: 'top 80%', once: true },
          });
          const node = step.querySelector('[data-node]');
          gsap.from(node, {
            backgroundColor: '#070908',
            boxShadow: '0 0 0px 0px rgba(185,226,96,0)',
            duration: 0.3,
            scrollTrigger: { trigger: node, start: `center ${TIP}`, toggleActions: 'play none none reverse' },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <ol ref={root} className="relative mt-16 space-y-20 lg:mt-24 lg:space-y-28">
      <li aria-hidden="true" className="absolute inset-y-0 left-[7px] w-px bg-white/10 lg:left-1/2">
        <span data-progress className="block h-full w-px origin-top bg-zest shadow-[0_0_14px_2px_rgba(185,226,96,0.55)]" />
      </li>

      {steps.map((step, i) => (
        <li key={step.title} data-step className="relative grid items-center gap-8 pl-10 lg:grid-cols-2 lg:gap-32 lg:pl-0">
          <span
            data-node
            aria-hidden="true"
            className="absolute left-0 top-24 h-[15px] w-[15px] rounded-full border border-zest bg-zest shadow-[0_0_18px_4px_rgba(185,226,96,0.45)] lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
          />

          <div data-rise className={`relative aspect-[1312/736] ${i % 2 ? 'lg:order-2' : ''}`}>
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] bg-[radial-gradient(closest-side,rgba(185,226,96,0.13),rgba(217,119,6,0.05)_65%,transparent)]"
            />
            <Image
              src={step.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 620px, 90vw"
              style={{ transform: `translateY(${step.shift})` }}
              className="object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.65)]"
            />
          </div>

          <div data-rise className={i % 2 ? 'lg:text-right' : ''}>
            <h3 className="font-display text-4xl font-semibold sm:text-5xl lg:text-6xl">{step.title}</h3>
            <p className={`mt-4 max-w-md text-base leading-relaxed text-ash lg:text-lg ${i % 2 ? 'lg:ml-auto' : ''}`}>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
