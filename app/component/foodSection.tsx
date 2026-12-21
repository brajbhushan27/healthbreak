import React from 'react';
import { Search, Sparkles } from 'lucide-react';
import { MenuItem, DipItem } from './menuData';

interface FoodSectionProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  dietFilter: 'ALL' | 'Veg' | 'Non-Veg';
  setDietFilter: (diet: 'ALL' | 'Veg' | 'Non-Veg') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredMenu: MenuItem[];
  dipsData: DipItem[];
}

export function FoodSection({
  selectedCategory,
  setSelectedCategory,
  dietFilter,
  setDietFilter,
  searchQuery,
  setSearchQuery,
  filteredMenu,
  dipsData,
}: FoodSectionProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 pb-24">
      {/* CATEGORIES & SEARCH */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 mb-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {['ALL', 'SANDWICHES', 'JUICES', 'SHAKES', 'BEVERAGES'].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-black tracking-wide transition-all duration-200 whitespace-nowrap active:scale-95 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#84CC16] text-[#122204] shadow-sm shadow-[#84CC16]/30 ring-2 ring-[#84CC16]/40'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search toast, cold-pressed, shake..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#84CC16] text-slate-800 shadow-2xs placeholder:text-slate-400 font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-xs font-bold p-1"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* VEG / NON-VEG DIETARY FILTER */}
      {(selectedCategory === 'ALL' || selectedCategory === 'SANDWICHES') && (
        <div className="flex items-center justify-between flex-wrap gap-3 mb-6 p-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
          <span className="text-xs font-bold text-slate-500 pl-2">Dietary Preference:</span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setDietFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                dietFilter === 'ALL'
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              All Menu
            </button>

            <button
              onClick={() => setDietFilter('Veg')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                dietFilter === 'Veg'
                  ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-500/40 shadow-2xs font-extrabold'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span className="w-3.5 h-3.5 border border-emerald-600 rounded-xs flex items-center justify-center p-[2px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              </span>
              <span>Pure Veg</span>
            </button>

            <button
              onClick={() => setDietFilter('Non-Veg')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                dietFilter === 'Non-Veg'
                  ? 'bg-rose-50 text-rose-800 ring-1 ring-rose-500/40 shadow-2xs font-extrabold'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span className="w-3.5 h-3.5 border border-rose-600 rounded-xs flex items-center justify-center p-[2px]">
                <span className="w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-b-[6px] border-b-rose-600" />
              </span>
              <span>Non-Veg (Chicken/Egg)</span>
            </button>
          </div>
        </div>
      )}

      {/* FOOD CARDS GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMenu.length > 0 ? (
          filteredMenu.map((item) => (
            <div
              key={item.id}
              className="group bg-white border border-slate-200/90 hover:border-[#84CC16]/60 rounded-3xl p-5 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#84CC16]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex justify-between items-center gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    {item.type === 'Veg' ? (
                      <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-emerald-300/60">
                        <span className="w-2.5 h-2.5 border border-emerald-700 rounded-xs flex items-center justify-center p-[1px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-700" />
                        </span>
                        <span>VEG</span>
                      </div>
                    ) : item.type === 'Non-Veg' ? (
                      <div className="flex items-center gap-1.5 bg-rose-50 text-rose-800 text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-rose-300/60">
                        <span className="w-2.5 h-2.5 border border-rose-700 rounded-xs flex items-center justify-center p-[1px]">
                          <span className="w-0 h-0 border-l-[2.5px] border-l-transparent border-r-[2.5px] border-r-transparent border-b-[5px] border-b-rose-700" />
                        </span>
                        <span>NON-VEG</span>
                      </div>
                    ) : (
                      <span className="bg-amber-50 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-md border border-amber-300/60 uppercase">
                        {item.type}
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">
                    {item.cat}
                  </span>
                </div>

                <h4 className="font-black text-slate-900 text-base mb-1.5 group-hover:text-[#4D7C0F] transition-colors leading-snug">
                  {item.name}
                </h4>
                <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed mb-5">{item.desc}</p>
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between">
                {item.price ? (
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">
                      Price
                    </span>
                    <span className="text-lg font-black text-slate-900 tracking-tight">₹{item.price}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Regular</span>
                      <span className="text-base font-black text-slate-900">₹{item.regPrice}</span>
                    </div>
                    <div className="pl-3 border-l border-slate-200">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Large</span>
                      <span className="text-base font-black text-slate-900">₹{item.lrgPrice}</span>
                    </div>
                  </div>
                )}

                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#3F6212] bg-[#ECFCCB]/80 border border-[#D9F99D] px-2.5 py-1.5 rounded-xl shadow-2xs">
                  Live Counter
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-slate-200/80">
            <p className="text-slate-500 text-sm font-medium mb-2">
              No items found matching your filter criteria.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('ALL');
                setDietFilter('ALL');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-[#65A30D] hover:underline cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* DIPS & PAIRINGS */}
      <div className="mt-14 relative rounded-3xl overflow-hidden border border-slate-200/80 bg-gradient-to-br from-white via-[#F8FAF4] to-[#F1F6EC] p-6 md:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6">
          <div>
            <h3 className="text-base md:text-lg font-black text-slate-900 flex items-center gap-2">
              <Sparkles size={18} className="text-[#84CC16]" />
              Pairings, Dips & Add-ons
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Handmade mint chutneys, cheese dips and toasted add-ons.
            </p>
          </div>
          <span className="text-[10px] font-black text-[#4D7C0F] bg-[#ECFCCB] px-3 py-1 rounded-full border border-[#D9F99D]">
            COUNTER SIDES
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
          {dipsData.map((dip, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-white border border-slate-200/70 hover:border-[#84CC16]/60 transition-all text-center shadow-2xs hover:shadow-sm"
            >
              <div className="text-xs font-bold text-slate-800 mb-1 truncate">{dip.name}</div>
              <div className="text-sm font-black text-[#4D7C0F]">₹{dip.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}