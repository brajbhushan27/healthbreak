import React from 'react';
import { Flame, Zap, CheckCircle2, Info, Monitor } from 'lucide-react';

interface HeroSectionProps {
  activeMode: 'food' | 'gaming';
  isOpen: boolean;
  mounted: boolean;
}

export function HeroSection({ activeMode, isOpen, mounted }: HeroSectionProps) {
  return (
    <section
      className={`relative overflow-hidden transition-all duration-500 px-4 ${
        activeMode === 'gaming' ? 'pt-20 pb-16' : 'pt-10 pb-16'
      }`}
    >
      {/* IN-STORE ROPE LIGHT FIXTURES (DARK THEME ONLY) */}
      {activeMode === 'gaming' && (
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-48 pointer-events-none select-none z-0 overflow-hidden transition-opacity duration-500"
        >
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#84CC16] to-transparent opacity-90 shadow-[0_0_24px_4px_#84CC16]" />
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[85%] h-48 bg-gradient-to-b from-amber-500/20 via-lime-500/10 to-transparent blur-3xl opacity-80" />

          <div className="max-w-4xl mx-auto h-full flex justify-around items-start px-4">
            {[
              { ropeH: 'h-14', glowDelay: 'delay-75' },
              { ropeH: 'h-24', glowDelay: 'delay-300' },
              { ropeH: 'h-16', glowDelay: 'delay-150' },
              { ropeH: 'h-28', glowDelay: 'delay-500' },
              { ropeH: 'h-20', glowDelay: 'delay-200' },
              { ropeH: 'h-24', glowDelay: 'delay-700' },
              { ropeH: 'h-12', glowDelay: 'delay-100' },
            ].map((pendant, idx) => (
              <div
                key={idx}
                className={`flex flex-col items-center transition-all duration-300 ${
                  idx >= 4 ? 'hidden md:flex' : idx >= 3 ? 'hidden sm:flex' : 'flex'
                }`}
              >
                <div className="w-2.5 h-1.5 bg-[#422006] rounded-t-sm" />
                <div
                  className={`w-[3px] ${pendant.ropeH} bg-gradient-to-b from-[#78350F] via-[#92400E] to-[#B45309] relative shadow-[0_1px_4px_rgba(0,0,0,0.7)]`}
                >
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#451A03_2px,#451A03_4px)] opacity-70" />
                </div>
                <div className="w-3.5 h-3 bg-[#78350F] rounded-md shadow-xs -my-0.5 z-10" />
                <div className="relative flex items-center justify-center -mt-0.5">
                  <div className={`absolute w-12 h-14 rounded-full bg-amber-400/40 blur-md animate-pulse ${pendant.glowDelay}`} />
                  <div className="relative w-4 h-6 rounded-b-full rounded-t-md bg-gradient-to-b from-amber-200/90 via-amber-400/80 to-amber-500/90 border border-amber-200/70 shadow-[0_0_16px_4px_rgba(251,191,36,0.6)] flex items-center justify-center">
                    <div className="w-1 h-3 bg-white rounded-full shadow-[0_0_6px_#FFF]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[420px] pointer-events-none blur-3xl opacity-50 transition-all duration-700 ${
          activeMode === 'food'
            ? 'bg-gradient-to-b from-[#BEF264]/40 via-[#ECFCCB]/20 to-transparent'
            : 'bg-gradient-to-b from-[#84CC16]/15 via-[#1D320F]/25 to-transparent'
        }`}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {activeMode === 'food' ? (
          /* FOOD HERO */
          <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="md:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#84CC16]/15 border border-[#84CC16]/30 text-[#3F6212] text-xs font-bold tracking-tight shadow-xs">
                <Flame size={14} className="text-[#65A30D] animate-pulse" />
                <span>Artisan Sandwiches • Cold-Pressed Juices • Super Shakes</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight leading-[1.15]">
                Fuel Up With Fresh, Crisp &{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4D7C0F] to-[#84CC16]">
                  Flavor-Packed
                </span>{' '}
                Bites.
              </h1>

              <p className="text-neutral-600 text-sm md:text-base leading-relaxed max-w-xl">
                Handcrafted layered toasts, cold-pressed raw fruit elixirs, and wholesome protein shakes prepared on-the-spot right inside Malviya Nagar.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {['100% Raw Cold-Pressed', 'Fresh Daily Breads', 'Pocket Friendly'].map((label, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs font-bold text-neutral-700 bg-white/90 backdrop-blur-sm border border-neutral-200/90 px-3.5 py-2 rounded-xl shadow-xs hover:border-[#84CC16]/60 transition-colors"
                  >
                    <CheckCircle2 size={15} className="text-[#65A30D] shrink-0" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Menu Highlights Card */}
            <div className="md:col-span-5 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#84CC16]/30 to-[#BEF264]/30 rounded-[2rem] blur-xl opacity-60 transition duration-500 group-hover:opacity-100" />

              <div className="relative bg-white/85 backdrop-blur-md p-6 rounded-3xl border border-[#D9F99D] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-black tracking-widest uppercase text-[#4D7C0F]">
                      On-The-Counter
                    </span>
                    <h3 className="text-lg font-black text-neutral-900 tracking-tight">Store Highlights</h3>
                  </div>

                  {mounted && (
                    isOpen ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black bg-[#84CC16] text-[#142405] tracking-wide shadow-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#142405] animate-ping" />
                        OPEN NOW
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black bg-rose-500/15 border border-rose-500/30 text-rose-700 tracking-wide shadow-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        CLOSED • OPENS 10 AM
                      </span>
                    )
                  )}
                </div>

                <p className="text-[14px] text-neutral-500 mb-4 leading-relaxed">
                  Fresh orders prepped live opposite MGF Metropolitan Mall, Khidki Village.
                </p>

                <div className="space-y-2.5 text-s">
                  {[
                    { icon: '🥪', name: 'Bombay Club Toast', tag: 'Must Try', price: '₹90' },
                    { icon: '🍉', name: 'Cold-Press Watermelon', tag: 'Pure Anaar / Melon', price: '₹60 / ₹90' },
                    { icon: '☕', name: 'Signature Cold Coffee', tag: 'House Frappe', price: '₹70 / ₹100' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center p-3 rounded-2xl bg-[#F9FAF6] border border-[#E4EAD9] hover:border-[#84CC16]/60 transition-all hover:bg-white"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base leading-none">{item.icon}</span>
                        <div>
                          <p className=" text-[14px] font-bold text-neutral-800">{item.name}</p>
                          <p className="text-[12px] text-neutral-500 font-medium">{item.tag}</p>
                        </div>
                      </div>
                      <span className="font-extrabold text-[#3F6212] bg-[#ECFCCB]/70 px-2 py-1 rounded-lg">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* GAMING HERO */
          <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="md:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#84CC16]/15 border border-[#84CC16]/30 text-[#A3E635] text-xs font-bold tracking-tight shadow-[0_0_15px_rgba(132,204,22,0.15)]">
                <Zap size={14} className="text-[#84CC16] animate-pulse" />
                <span>Sony PS5 Lounge • 240Hz Esports Rigs • 4K HDR OLEDs</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.12]">
                Next-Gen PS5 Lounges &{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A3E635] via-[#84CC16] to-[#38BDF8]">
                  High-FPS Arenas.
                </span>
              </h1>

              <p className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-xl">
                Drop in for couch split-screen showdowns on 65" 4K 120Hz displays with beanbag seating, or lock in on RTX 4070 rigs with zero-lag fiber ping[cite: 2].
              </p>

              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: 'PS5 DualSense Haptics', color: 'text-sky-400 border-sky-500/30 bg-sky-500/10' },
                  { label: 'EA FC 25 & Tekken 8 Ready', color: 'text-[#A3E635] border-[#84CC16]/30 bg-[#84CC16]/10' },
                  { label: '240Hz Fast-IPS Rigs', color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' },
                ].map((b, i) => (
                  <span
                    key={i}
                    className={`text-xs font-bold px-3 py-1.5 rounded-xl border backdrop-blur-md ${b.color}`}
                  >
                    {b.label}
                  </span>
                ))}
              </div>

              <div className="p-3.5 bg-black/50 border border-[#273B19] rounded-2xl flex items-center gap-3.5 shadow-inner">
                <div className="p-2 rounded-xl bg-[#84CC16]/20 text-[#84CC16] shrink-0">
                  <Info size={18} />
                </div>
                <p className="text-xs text-neutral-300 leading-snug">
                  <strong className="text-[#A3E635]">Walk-in Play:</strong> No advance booking needed. Buy hourly tokens directly at the front counter.
                </p>
              </div>
            </div>

            {/* Real In-Store Lounge Preview Card */}
            <div className="md:col-span-5 relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-fuchsia-600/30 via-purple-600/20 to-[#84CC16]/30 rounded-[2.2rem] blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />

              <div className="relative rounded-3xl overflow-hidden border border-[#3B254D] bg-[#0E0B14] shadow-2xl">
                <div className="relative h-60 w-full overflow-hidden">
                  <img
                    src="/gaming-lounge.png"
                    alt="Healthy Break PS5 Gaming Lounge"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B14] via-[#0E0B14]/40 to-transparent" />

                  <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-purple-500/40">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[10px] font-black text-white tracking-wider uppercase">
                      In-Store Lounge
                    </span>
                  </div>

                  <img
                    src="/console2.webp"
                    alt="Controller"
                    className="absolute -bottom-6 -right-6 w-32 h-32 object-contain opacity-40 pointer-events-none drop-shadow-[0_0_20px_rgba(56,189,248,0.5)]"
                  />
                </div>

                <div className="p-5 space-y-3 relative z-10">
                  <div className="flex justify-between items-center">
                    <h3 className="text-base font-black text-white flex items-center gap-2">
                      <Monitor size={17} className="text-[#A3E635]" />
                      VIP 4K Couch Setup
                    </h3>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      DOLBY VISION
                    </span>
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Full beanbag and plush lounge seating with DualSense wireless controllers, running Tekken 8, Mortal Kombat 1, and EA FC 25 on 120Hz panels[cite: 2, 4].
                  </p>

                  <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs">
                    <span className="text-neutral-400">
                      Status: <strong className="text-white">Rigs Available</strong>
                    </span>
                    <span className="text-[#A3E635] font-extrabold text-[11px] bg-[#84CC16]/10 px-2.5 py-1 rounded-lg border border-[#84CC16]/20">
                      Passes at Counter
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}