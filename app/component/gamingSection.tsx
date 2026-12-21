import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export function GamingSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 pb-20">
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {/* Card 1: PS5 VIP Lounge */}
        <div className="bg-[#111A0C] border border-[#233814] rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-[#84CC16]/60 transition-all shadow-lg hover:shadow-[0_0_25px_rgba(132,204,22,0.15)]">
          <div className="relative h-44 w-full overflow-hidden">
            <img
              src="/gaming-lounge.png"
              alt="PS5 Console Lounge"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111A0C] via-transparent to-black/30" />
            <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-[#A3E635] text-[10px] font-black px-2.5 py-1 rounded-md border border-[#84CC16]/30">
              PS5 & SERIES X
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-black text-white mb-1.5">VIP 4K Console Lounge</h3>
              <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
                Plush beanbags and couch seating designed for multiplayer rivalries on 65" 120Hz OLEDs[cite: 2].
              </p>
              <ul className="space-y-1.5 text-xs text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-[#84CC16] shrink-0" />
                  <span>DualSense wireless haptic controllers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-[#84CC16] shrink-0" />
                  <span>EA FC 25, Tekken 8, Mortal Kombat</span>
                </li>
              </ul>
            </div>
            <div className="mt-5 pt-3 border-t border-[#1C2C10] text-[11px] font-bold text-neutral-400 text-center">
              Hourly Passes at Counter
            </div>
          </div>
        </div>

        {/* Card 2: RTX 4070 Battlestations */}
        <div className="bg-[#111A0C] border border-[#233814] rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-[#84CC16]/60 transition-all shadow-lg hover:shadow-[0_0_25px_rgba(132,204,22,0.15)]">
          <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-neutral-900 to-black flex items-center justify-center">
            <img
              src="/ps5-controller.png"
              alt="Esports Rig"
              className="w-40 h-40 object-contain drop-shadow-[0_0_20px_rgba(132,204,22,0.4)] group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111A0C] via-transparent to-transparent" />
            <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-[#A3E635] text-[10px] font-black px-2.5 py-1 rounded-md border border-[#84CC16]/30">
              RTX 4070 OC
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-black text-white mb-1.5">Pro PC Battlestations</h3>
              <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
                Airflow towers engineered for competitive high-framerate 1080p and 1440p tournament play.
              </p>
              <ul className="space-y-1.5 text-xs text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-[#84CC16] shrink-0" />
                  <span>240Hz Fast-IPS 1ms gaming panels</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-[#84CC16] shrink-0" />
                  <span>Cherry MX Red mechanical keyboards</span>
                </li>
              </ul>
            </div>
            <div className="mt-5 pt-3 border-t border-[#1C2C10] text-[11px] font-bold text-neutral-400 text-center">
              Low Ping Dedicated Fiber
            </div>
          </div>
        </div>

        {/* Card 3: Game Roster & Cross-Play */}
        <div className="bg-[#111A0C] border border-[#233814] rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-[#84CC16]/60 transition-all shadow-lg hover:shadow-[0_0_25px_rgba(132,204,22,0.15)]">
          <div className="relative h-44 w-full overflow-hidden">
            <img
              src="/allstars.jpg"
              alt="Multiplayer Catalog"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111A0C] via-transparent to-black/30" />
            <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-sky-400 text-[10px] font-black px-2.5 py-1 rounded-md border border-sky-500/30">
              50+ PRE-INSTALLED
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-black text-white mb-1.5">Curated Game Library</h3>
              <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
                Always updated with the latest competitive patches, sports titles, and co-op favorites.
              </p>
              <ul className="space-y-1.5 text-xs text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-[#84CC16] shrink-0" />
                  <span>Sim Racing cockpit with Logitech G29 pedals</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-[#84CC16] shrink-0" />
                  <span>Valorant, CS2, Fortnite & GTA V</span>
                </li>
              </ul>
            </div>
            <div className="mt-5 pt-3 border-t border-[#1C2C10] text-[11px] font-bold text-neutral-400 text-center">
              Local LAN Accounts Ready
            </div>
          </div>
        </div>
      </div>

      {/* PLAYSTATION 5 DASHBOARD CATALOG SHOWCASE */}
      <div className="relative rounded-3xl overflow-hidden border border-[#2B3F1B] bg-gradient-to-b from-[#111B0C] to-[#0A1007] p-6 md:p-8 shadow-2xl mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <span className="text-[11px] font-black text-[#84CC16] uppercase tracking-widest block mb-1">
              Installed & Ready To Play
            </span>
            <h3 className="text-xl md:text-2xl font-black text-white">Featured PS5 & PC Library</h3>
          </div>
          <div className="flex items-center gap-2 text-xs bg-black/50 border border-white/10 px-3.5 py-1.5 rounded-xl text-neutral-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Updated Weekly with New Titles
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-inner group">
          <img
            src="/ps5-dashboard.png"
            alt="PS5 Dashboard Games Menu"
            className="w-full h-56 md:h-72 object-cover object-top filter brightness-95 group-hover:brightness-105 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap justify-between items-end gap-3">
            <div>
              <p className="text-xs font-black text-[#A3E635] uppercase tracking-wider">Instant Boot</p>
              <h4 className="text-lg md:text-xl font-black text-white">EA FC 25, Mortal Kombat 1, Tekken 8</h4>
              <p className="text-xs text-neutral-300">
                Sign in with your own PlayStation Network account or play on our loaded guest profiles.
              </p>
            </div>
            <span className="text-xs font-bold text-[#0D1606] bg-[#84CC16] px-3 py-1.5 rounded-lg shadow-md">
              No Download Wait
            </span>
          </div>
        </div>
      </div>

      {/* UPCOMING TOURNAMENTS */}
      <div className="bg-[#121B0D] border border-[#243715] rounded-3xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <span className="text-[11px] font-bold text-[#84CC16] uppercase tracking-wider block mb-1">
              Community Showdowns
            </span>
            <h3 className="text-xl font-black text-white">Upcoming In-House Tournaments</h3>
          </div>
          <div className="text-xs text-gray-400 bg-black/40 px-3 py-1.5 rounded-lg border border-[#263C16]">
            Registration at Store Counter
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-black/40 border border-[#223315] hover:border-[#84CC16]/40 transition-colors">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-white">Valorant 5v5 Scrim</span>
              <span className="text-[#84CC16] font-bold text-[10px]">Saturday @ 4 PM</span>
            </div>
            <p className="text-gray-400 text-[11px]">Best of 3 custom lobby on local 0ms LAN ping servers.</p>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-[#223315] hover:border-[#84CC16]/40 transition-colors">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-white">EA FC 25 Showdown</span>
              <span className="text-[#84CC16] font-bold text-[10px]">Friday @ 5 PM</span>
            </div>
            <p className="text-gray-400 text-[11px]">1v1 PS5 bracket challenge with dual 4K monitors.</p>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-[#223315] hover:border-[#84CC16]/40 transition-colors">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-white">Tekken 8 King of Iron Fist</span>
              <span className="text-[#84CC16] font-bold text-[10px]">Sunday @ 3 PM</span>
            </div>
            <p className="text-gray-400 text-[11px]">Double elimination arcade style matches on PS5.</p>
          </div>
        </div>
      </div>
    </section>
  );
}