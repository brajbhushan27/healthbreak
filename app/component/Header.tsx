import React from 'react';
import { MapPin, Phone } from 'lucide-react';

interface HeaderProps {
  activeMode: 'food' | 'gaming';
}

export function Header({ activeMode }: HeaderProps) {
  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-500 ${
        activeMode === 'food'
          ? 'bg-white/80 border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)]'
          : 'bg-[#0E150B]/85 border-[#203114]/90 shadow-[0_1px_12px_rgba(0,0,0,0.4)]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* BRAND IDENTITY */}
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-11 h-11 rounded-xl p-1 shrink-0 transition-all duration-300 flex items-center justify-center border shadow-xs ${
              activeMode === 'food'
                ? 'bg-neutral-50/90 border-slate-200/70 hover:border-[#84CC16]/60'
                : 'bg-[#152110]/90 border-[#273D19] hover:border-[#84CC16]/60 shadow-[0_0_12px_rgba(132,204,22,0.1)]'
            }`}
          >
            <img
              src="/brandlogo.png"
              alt="Healthy Break Logo"
              className="w-full h-full object-contain select-none transition-transform duration-300 hover:scale-105"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={`font-black tracking-tight text-base sm:text-lg leading-tight truncate transition-colors duration-300 ${
                  activeMode === 'food' ? 'text-slate-900' : 'text-white'
                }`}
              >
                Healthy Break
              </span>
              <span className="hidden xs:inline-flex text-[9px] font-black tracking-wider bg-[#84CC16] text-[#122204] px-1.5 py-0.5 rounded-md uppercase shrink-0 shadow-xs">
                DELHI
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-bold text-[#65A30D] tracking-wider uppercase flex items-center gap-1.5 truncate">
              <span>Too Good To Share</span>
              <span className="inline-block w-1 h-1 rounded-full bg-[#84CC16]/60" />
              <span className="text-[10px] font-medium lowercase text-neutral-400">fresh daily</span>
            </p>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="https://share.google/RCS0sYmo6dWjtih5z"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-xl border transition-all duration-200 group ${
              activeMode === 'food'
                ? 'border-slate-200 bg-white/60 text-slate-600 hover:text-slate-900 hover:border-slate-300 hover:bg-white shadow-xs'
                : 'border-[#263C18] bg-[#121D0E]/80 text-[#A3E635] hover:text-white hover:border-[#3B5B25] hover:bg-[#182613]'
            }`}
          >
            <MapPin size={14} className="text-[#84CC16] transition-transform duration-200 group-hover:scale-110" />
            <span className="max-w-[210px] truncate">Opp. MGF Metropolitan, Malviya Nagar</span>
          </a>

          <a
            href="tel:+919876543210"
            className="relative group overflow-hidden flex items-center gap-2 bg-[#84CC16] hover:bg-[#74B613] active:scale-95 text-[#122204] font-black text-xs px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all duration-200 shadow-[0_2px_10px_rgba(132,204,22,0.25)] hover:shadow-[0_4px_16px_rgba(132,204,22,0.35)]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none"
            />
            <Phone size={14} className="fill-current transition-transform duration-200 group-hover:rotate-12" />
            <span className="tracking-wide uppercase text-[11px] sm:text-xs">Call Counter</span>
          </a>
        </div>
      </div>
    </header>
  );
}