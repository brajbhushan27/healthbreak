'use client';

import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface Option {
  id: string;
  name: string;
  price: number;
  calories: number;
  protein: number;
  carbs: number;
  tag?: string;
}

export interface BuilderGroup {
  title: string;
  options: Option[];
  picked: Option[];
  pick: (option: Option) => void;
  max: number;
}

export interface BreakBuilderProps {
  groups: BuilderGroup[];
  totals: { price: number; calories: number; protein: number; carbs: number };
  added: boolean;
  onAdd: () => void;
}

export default function BreakBuilder({ groups, totals, added, onAdd }: BreakBuilderProps) {
  // Phones and tablets open one step at a time; large screens show all four
  const [openStep, setOpenStep] = useState<number>(0);
  const build = groups.flatMap((group) => group.picked.map((p) => p.name)).join(', ');

  return (
    <div className="mt-12 rounded-3xl border border-white/10 bg-[#0D1410]/90 p-3 backdrop-blur-xl sm:p-6 xl:p-8">
      <div className="xl:grid xl:grid-cols-4 xl:gap-6">
        {groups.map((group, i) => {
          const isOpen = openStep === i;
          const hint = group.max === 1 ? 'Pick one' : `${group.picked.length} of ${group.max}`;
          const panelId = `builder-step-${i}`;
          return (
            <section key={group.title} aria-label={group.title} className="min-w-0 border-b border-white/10 xl:border-0">
              <button
                type="button"
                onClick={() => setOpenStep(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-16 w-full items-center gap-4 px-2 py-3 text-left transition active:scale-95 xl:hidden"
              >
                <span className={`font-display text-2xl font-semibold tabular-nums ${isOpen ? 'text-zest' : 'text-ash'}`}>{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-semibold">{group.title}</span>
                  <span className="block truncate text-sm text-ash">{group.picked.map((p) => p.name).join(', ') || 'None'}</span>
                </span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-zest transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              <div className="hidden items-baseline justify-between border-b border-white/10 pb-4 xl:flex">
                <h3 className="font-display text-2xl font-semibold">{group.title}</h3>
                <span className="text-sm text-ash">{hint}</span>
              </div>

              <div id={panelId} className={`${isOpen ? 'grid' : 'hidden'} gap-2.5 pb-5 sm:grid-cols-2 xl:grid xl:grid-cols-1 xl:pb-0 xl:pt-4`}>
                {group.options.map((opt) => {
                  const active = group.picked.some((p) => p.id === opt.id);
                  const full = !active && group.max > 1 && group.picked.length >= group.max;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      disabled={full}
                      onClick={() => group.pick(opt)}
                      className={`flex min-h-16 items-center gap-3 rounded-xl border px-4 py-3 text-left transition enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 ${
                        active ? 'border-zest bg-zest/10' : 'border-white/10 bg-white/[0.03] enabled:hover:border-white/30'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${active ? 'border-zest bg-zest text-black' : 'border-white/30'}`}
                      >
                        {active && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-semibold leading-snug">{opt.name}</span>
                        <span className="block text-sm text-ash">
                          {opt.protein}g, {opt.calories} kcal
                        </span>
                      </span>
                      <span className={`text-[15px] font-semibold tabular-nums ${active ? 'text-zest' : ''}`}>₹{opt.price}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Stays in reach while choosing */}
      <div className="sticky bottom-3 z-20 mt-4 flex items-center justify-between gap-4 rounded-2xl border border-zest/30 bg-[#0a100c]/95 p-3 pl-4 shadow-[0_-8px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-4 sm:pl-6 xl:mt-8">
        <div className="min-w-0">
          <p className="hidden truncate text-[15px] font-medium sm:block">{build}</p>
          <p className="text-2xl font-bold tabular-nums text-zest sm:hidden">₹{totals.price}</p>
          <p className="text-sm tabular-nums text-ash" aria-live="polite">
            {totals.protein}g<span className="hidden sm:inline"> protein</span>, {totals.calories} kcal<span className="hidden sm:inline">, {totals.carbs}g carbs</span>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-6">
          <p className="hidden text-3xl font-bold tabular-nums text-zest sm:block">₹{totals.price}</p>
          <button
            type="button"
            onClick={onAdd}
            className="min-h-12 rounded-xl bg-zest px-4 text-[15px] font-bold text-black transition hover:bg-sun active:scale-95 sm:px-7"
          >
            {added ? 'Added to order' : 'Add Custom Build'}
          </button>
        </div>
      </div>
    </div>
  );
}
