'use client';

import { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Lenis inertia scrolling, driven by GSAP's ticker so pins and scrubs stay in step. */
export default function SmoothScroll() {
  // Undefined on first render: ReactLenis creates the instance in its own effect.
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lenis.destroy();
      return;
    }

    const tick = (time: number): void => lenis.raf(time * 1000);
    const offScroll = lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      offScroll();
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [lenis]);

  return <ReactLenis root options={{ autoRaf: false, lerp: 0.1, anchors: true }} />;
}
