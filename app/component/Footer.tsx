import React from 'react';
import { MapPin, Clock, ExternalLink } from 'lucide-react';

interface FooterProps {
  activeMode: 'food' | 'gaming';
}

export function Footer({ activeMode }: FooterProps) {
  return (
    <footer
      className={`border-t transition-colors duration-500 ${
        activeMode === 'food'
          ? 'bg-white border-gray-200 text-gray-700'
          : 'bg-[#0A0F07] border-[#1C2C11] text-gray-400'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          {/* BRAND SUMMARY */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center bg-transparent shrink-0">
                <img
                  src="/brandlogo.png"
                  alt="Healthy Break Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className={`font-black text-lg ${activeMode === 'food' ? 'text-gray-900' : 'text-white'}`}>
                Healthy Break
              </span>
            </div>
            <p className="text-xs leading-relaxed">
              Handcrafted Sandwiches, 100% Fresh Cold-Press Juices and High-Refresh Gaming Battlestations.
            </p>
            <div className="text-xs font-semibold text-[#65A30D]">
              "Too Good To Share"
            </div>
          </div>

          {/* LOCATION CARD */}
          <div className="md:col-span-5 space-y-2 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#84CC16]">Store Location</div>
            <p className="leading-relaxed">
              Healthy Break, T-88/C2, Ground Floor, Opposite MGF Metropolitan Mall, Khirki Extension, Malviya Nagar, New Delhi, Delhi 110017
            </p>
            <div className="pt-2">
              <a
                href="https://share.google/RCS0sYmo6dWjtih5z"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#84CC16] hover:bg-[#65A30D] text-[#1A2E05] px-3.5 py-2 rounded-xl font-bold text-xs transition-colors"
              >
                <MapPin size={14} />
                <span>Open in Google Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* HOURS & COUNTER INFO */}
          <div className="md:col-span-3 space-y-2 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#84CC16]">Operational Hours</div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-[#84CC16]" />
              <span>Monday – Sunday: 10:00 AM – 10:00 PM</span>
            </div>
            <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 mt-3 text-[11px]">
              Food counter and gaming passes are issued directly in-store.
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-gray-500">
          <div>© Healthy Break. All rights reserved.</div>
          <div>Opposite MGF Metropolitan Mall, Malviya Nagar</div>
        </div>
      </div>
    </footer>
  );
}