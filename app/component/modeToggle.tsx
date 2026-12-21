import React from 'react';

interface ModeToggleProps {
  activeMode: 'food' | 'gaming';
  setActiveMode: (mode: 'food' | 'gaming') => void;
}

export function ModeToggle({ activeMode, setActiveMode }: ModeToggleProps) {
  return (
    <nav
      className={`sticky top-16 z-40 py-2.5 px-4 backdrop-blur-xl border-b transition-colors duration-500 shadow-sm ${
        activeMode === 'food'
          ? 'bg-[#F4F7EE]/85 border-[#E2E8DF]/90 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]'
          : 'bg-[#121B0E]/90 border-[#233516] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.45)]'
      }`}
    >
      <div
        className={`max-w-md mx-auto relative flex items-center p-1 rounded-2xl border transition-all duration-300 ${
          activeMode === 'food'
            ? 'bg-black/[0.04] border-black/[0.06] shadow-inner'
            : 'bg-black/50 border-[#84CC16]/25 shadow-inner'
        }`}
      >
        {/* Sliding Background Pill */}
        <div
          aria-hidden="true"
          className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none ${
            activeMode === 'food'
              ? 'translate-x-0 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] border border-black/[0.04]'
              : 'translate-x-full bg-[#84CC16] shadow-[0_4px_16px_rgba(132,204,22,0.35),inset_0_1px_0_rgba(255,255,255,0.4)] border border-[#A3E635]/40'
          }`}
        />

        <button
          type="button"
          onClick={() => setActiveMode('food')}
          className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs md:text-sm font-black tracking-wider transition-colors duration-200 select-none active:scale-[0.98] ${
            activeMode === 'food'
              ? 'text-[#1E293B]'
              : 'text-neutral-500 hover:text-neutral-300'
          }`}
        >
          <div className="w-5 h-5 shrink-0 flex items-center justify-center">
            <img
              src="/fast-food.png"
              alt="Food & Drinks"
              className={`w-full h-full object-contain transition-all duration-200 ${
                activeMode === 'food' ? 'opacity-100' : 'opacity-60 grayscale'
              }`}
            />
          </div>
          <span>FOOD & DRINKS</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveMode('gaming')}
          className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs md:text-sm font-black tracking-wider transition-colors duration-200 select-none active:scale-[0.98] ${
            activeMode === 'gaming'
              ? 'text-[#0F1C04]'
              : 'text-neutral-500 hover:text-neutral-800'
          }`}
        >
          <div className="w-5 h-5 shrink-0 flex items-center justify-center">
            <img
              src="/game-console.png"
              alt="Gaming Arena"
              className={`w-full h-full object-contain transition-all duration-200 ${
                activeMode === 'gaming' ? 'brightness-0' : 'opacity-60'
              }`}
            />
          </div>
          <span>GAMING ARENA</span>
        </button>
      </div>
    </nav>
  );
}