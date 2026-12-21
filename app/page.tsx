'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Leaf,
  MapPin,
  Minus,
  Phone,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import ExplodedSandwichCard from './component/ExplodedSandwichCard';

// --- Strict TypeScript Interfaces ---

type MenuCategory =
  | 'All'
  | 'Signature Sandwiches'
  | 'High-Protein'
  | 'Cold-Pressed & Smoothies'
  | 'Sides';

interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  calories: number;
  protein: number;
  carbs: number;
  isVeg: boolean;
  badge?: string;
  image: string;
  description: string;
  ingredients: string[];
}

interface BuilderOption {
  id: string;
  name: string;
  price: number;
  calories: number;
  protein: number;
  carbs: number;
  tag?: string;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  image: string;
  calories: number;
  protein: number;
  details?: string;
}

// --- Configuration (Update with your Agra details) ---

const WHATSAPP_NUMBER = '919876543210';
const SHOP_ADDRESS = 'Coming Soon';
const SHOP_HOURS = 'Daily, 8:00 AM – 10:30 PM';

// --- Curated Menu Data with Editorial Photography ---

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'avocado-pesto-sourdough',
    name: 'Avocado & Walnut Pesto',
    category: 'Signature Sandwiches',
    price: 269,
    calories: 420,
    protein: 16,
    carbs: 38,
    isVeg: true,
    badge: 'House Favorite',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80',
    description:
      'Smashed Hass avocado, house-ground walnut basil pesto, heirloom tomatoes, and hydroponic microgreens on 24-hour sourdough.',
    ingredients: ['Sourdough', 'Hass Avocado', 'Walnut Pesto', 'Microgreens'],
  },
  {
    id: 'tandoori-paneer-tikka',
    name: 'Smoked Paneer Tikka Melt',
    category: 'High-Protein',
    price: 249,
    calories: 485,
    protein: 29,
    carbs: 34,
    isVeg: true,
    badge: '29g Protein',
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80',
    description:
      'Char-grilled malai paneer marinated in hung curd and roasted spices, pickled red onions, and mint Greek yogurt spread.',
    ingredients: ['Malai Paneer', 'Hung Curd Dip', 'Pickled Onion', 'Multigrain'],
  },
  {
    id: 'peri-peri-chicken-club',
    name: 'Herb Chicken & Garlic Hummus',
    category: 'High-Protein',
    price: 289,
    calories: 510,
    protein: 38,
    carbs: 36,
    isVeg: false,
    badge: '38g Protein',
    image:
      'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=900&q=80',
    description:
      'Sous-vide herb chicken breast, velvety roasted garlic hummus, charred bell peppers, and crisp romaine in seeded ciabatta.',
    ingredients: ['Chicken Breast', 'Garlic Hummus', 'Bell Peppers', 'Ciabatta'],
  },
  {
    id: 'mediterranean-falafel-melt',
    name: 'Roasted Beet & Falafel Press',
    category: 'Signature Sandwiches',
    price: 229,
    calories: 440,
    protein: 18,
    carbs: 46,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=900&q=80',
    description:
      'Air-baked chickpea herb falafel, beetroot tahini emulsion, English cucumber ribbons, and aged feta pressed warm.',
    ingredients: ['Baked Falafel', 'Beet Tahini', 'Feta', 'Multigrain'],
  },
  {
    id: 'egg-white-truffle-brioche',
    name: 'Whipped Egg & Baby Spinach',
    category: 'High-Protein',
    price: 219,
    calories: 390,
    protein: 27,
    carbs: 31,
    isVeg: false,
    badge: 'Morning Pick',
    image:
      'https://images.unsplash.com/photo-1525351326368-efbb5cb6814d?auto=format&fit=crop&w=900&q=80',
    description:
      'Soft-folded pasture-raised eggs with sautéed baby spinach, caramelized shallots, cracked pepper, and light cheddar.',
    ingredients: ['3 Eggs', 'Baby Spinach', 'Caramelized Onion', 'Oat Loaf'],
  },
  {
    id: 'citrus-glow-coldpress',
    name: 'Agra Sunrise Cold-Pressed',
    category: 'Cold-Pressed & Smoothies',
    price: 159,
    calories: 120,
    protein: 2,
    carbs: 28,
    isVeg: true,
    badge: 'Zero Sugar',
    image:
      'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=80',
    description:
      'Cold-extracted Valencia orange, Nagpur carrot, fresh ginger root, and raw turmeric. Bottled fresh, never pasteurized.',
    ingredients: ['Orange', 'Carrot', 'Ginger', 'Turmeric'],
  },
  {
    id: 'matcha-protein-shake',
    name: 'Wild Berry & Whey Isolate',
    category: 'Cold-Pressed & Smoothies',
    price: 219,
    calories: 290,
    protein: 24,
    carbs: 26,
    isVeg: true,
    badge: 'Post-Workout',
    image:
      'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=80',
    description:
      'Wild blueberries, strawberries, unflavored whey isolate, soaked chia seeds, and house-made almond milk.',
    ingredients: ['Blueberries', 'Whey Isolate', 'Chia', 'Almond Milk'],
  },
  {
    id: 'sweet-potato-wedges',
    name: 'Rosemary Sweet Potato Wedges',
    category: 'Sides',
    price: 149,
    calories: 210,
    protein: 4,
    carbs: 42,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=80',
    description:
      'Air-roasted skin-on sweet potato tossed in flaky sea salt, rosemary, and smoked paprika. Served with Greek yogurt ranch.',
    ingredients: ['Sweet Potato', 'Rosemary', 'Zero Seed Oil', 'Yogurt Dip'],
  },
];

const BREAD_OPTIONS: BuilderOption[] = [
  { id: 'sourdough', name: 'Artisan Multigrain Sourdough', price: 99, calories: 190, protein: 7, carbs: 36, tag: 'Baked 6 AM' },
  { id: 'ciabatta', name: 'Seeded Whole-Wheat Ciabatta', price: 109, calories: 210, protein: 8, carbs: 39 },
  { id: 'protein-wrap', name: 'High-Protein Millet Wrap', price: 89, calories: 160, protein: 11, carbs: 22, tag: 'Low Carb' },
  { id: 'lettuce-bowl', name: 'Crisp Romaine Crunch Bowl', price: 79, calories: 45, protein: 3, carbs: 7, tag: 'Keto' },
];

const PROTEIN_OPTIONS: BuilderOption[] = [
  { id: 'paneer', name: 'Char-Grilled Malai Paneer', price: 90, calories: 210, protein: 18, carbs: 4, tag: 'Veg' },
  { id: 'tofu', name: 'Smoked Teriyaki Tofu', price: 85, calories: 150, protein: 16, carbs: 6, tag: 'Vegan' },
  { id: 'chicken', name: 'Herb Sous-Vide Chicken', price: 110, calories: 185, protein: 28, carbs: 1, tag: 'Leanest' },
  { id: 'egg-mash', name: 'Cracked Pepper Egg Fold', price: 75, calories: 170, protein: 14, carbs: 2 },
];

const TOPPING_OPTIONS: BuilderOption[] = [
  { id: 'avocado', name: 'Hass Avocado Slices', price: 65, calories: 80, protein: 1, carbs: 4 },
  { id: 'microgreens', name: 'Hydroponic Microgreens', price: 30, calories: 10, protein: 1, carbs: 1 },
  { id: 'pickled-onion', name: 'Pickled Red Onions', price: 20, calories: 15, protein: 0, carbs: 3 },
  { id: 'roasted-peppers', name: 'Charred Bell Peppers', price: 25, calories: 20, protein: 1, carbs: 4 },
  { id: 'jalapenos', name: 'Crisp Jalapeños', price: 20, calories: 8, protein: 0, carbs: 1 },
  { id: 'feta', name: 'Greek Feta Crumble', price: 45, calories: 75, protein: 4, carbs: 1 },
];

const SAUCE_OPTIONS: BuilderOption[] = [
  { id: 'pesto', name: 'Walnut Basil Pesto', price: 35, calories: 70, protein: 2, carbs: 2 },
  { id: 'mint-yogurt', name: 'Mint Greek Yogurt', price: 25, calories: 35, protein: 3, carbs: 3, tag: 'Zero Mayo' },
  { id: 'chipotle-hummus', name: 'Smoky Chipotle Hummus', price: 30, calories: 55, protein: 3, carbs: 6 },
  { id: 'honey-mustard', name: 'Raw Honey Dijon', price: 25, calories: 45, protein: 1, carbs: 7 },
];

const CATEGORIES: MenuCategory[] = [
  'All',
  'Signature Sandwiches',
  'High-Protein',
  'Cold-Pressed & Smoothies',
  'Sides',
];

const CRAFT_PILLARS = [
  {
    number: '01',
    title: '24-Hour Wild Sourdough',
    body: 'Slow-fermented every morning at 6 AM. Zero commercial white bread, zero preservatives, naturally light on digestion.',
  },
  {
    number: '02',
    title: 'Zero Commercial Mayo',
    body: 'Every spread is whisked in-house using hung Greek yogurt, roasted garlic, walnut pesto, and cold-pressed olive oil.',
  },
  {
    number: '03',
    title: 'Weighed & Macro-Verified',
    body: 'Every protein portion is weighed on kitchen scales so your calories and protein numbers are honest—never guessed.',
  },
  {
    number: '04',
    title: 'Cold-Pressed to Order',
    body: 'Hydraulic-pressed juices and whey isolate smoothies made fresh with zero syrups, concentrates, or refined sugar.',
  },
];

export default function HealthyBreakPage() {
  // Menu State
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [vegOnly, setVegOnly] = useState<boolean>(false);

  // Builder State
  const [selectedBread, setSelectedBread] = useState<BuilderOption>(BREAD_OPTIONS[0]);
  const [selectedProtein, setSelectedProtein] = useState<BuilderOption>(PROTEIN_OPTIONS[0]);
  const [selectedToppings, setSelectedToppings] = useState<BuilderOption[]>([
    TOPPING_OPTIONS[0],
    TOPPING_OPTIONS[1],
  ]);
  const [selectedSauces, setSelectedSauces] = useState<BuilderOption[]>([SAUCE_OPTIONS[1]]);
  const [builderAddedFlash, setBuilderAddedFlash] = useState<boolean>(false);

  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>('');
  const [orderType, setOrderType] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [copiedOrder, setCopiedOrder] = useState<boolean>(false);

  const filteredMenu = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const categoryMatch = activeCategory === 'All' || item.category === activeCategory;
      const vegMatch = !vegOnly || item.isVeg;
      return categoryMatch && vegMatch;
    });
  }, [activeCategory, vegOnly]);

  const customTotals = useMemo(() => {
    const allParts: BuilderOption[] = [
      selectedBread,
      selectedProtein,
      ...selectedToppings,
      ...selectedSauces,
    ];
    return allParts.reduce(
      (acc, curr) => ({
        price: acc.price + curr.price,
        calories: acc.calories + curr.calories,
        protein: acc.protein + curr.protein,
        carbs: acc.carbs + curr.carbs,
      }),
      { price: 0, calories: 0, protein: 0, carbs: 0 }
    );
  }, [selectedBread, selectedProtein, selectedToppings, selectedSauces]);

  const cartSummary = useMemo(() => {
    return cart.reduce(
      (acc, item) => ({
        count: acc.count + item.qty,
        subtotal: acc.subtotal + item.price * item.qty,
        calories: acc.calories + item.calories * item.qty,
        protein: acc.protein + item.protein * item.qty,
      }),
      { count: 0, subtotal: 0, calories: 0, protein: 0 }
    );
  }, [cart]);

  // --- Handlers ---

  const addMenuItemToCart = (item: MenuItem): void => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          price: item.price,
          qty: 1,
          image: item.image,
          calories: item.calories,
          protein: item.protein,
        },
      ];
    });
  };

  const updateCartQty = (id: string, delta: number): void => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const getItemQty = (id: string): number => {
    return cart.find((c) => c.id === id)?.qty ?? 0;
  };

  const toggleMultiOption = (
    option: BuilderOption,
    list: BuilderOption[],
    setter: React.Dispatch<React.SetStateAction<BuilderOption[]>>,
    max: number
  ): void => {
    const exists = list.some((item) => item.id === option.id);
    if (exists) {
      setter(list.filter((item) => item.id !== option.id));
    } else if (list.length < max) {
      setter([...list, option]);
    }
  };

  const addCustomSandwichToCart = (): void => {
    const toppingsText =
      selectedToppings.length > 0
        ? selectedToppings.map((t) => t.name).join(', ')
        : 'No extra crunch';
    const saucesText =
      selectedSauces.length > 0 ? selectedSauces.map((s) => s.name).join(', ') : 'No dressing';

    const customItem: CartItem = {
      id: `custom-${Date.now()}`,
      name: `Custom ${selectedProtein.name.split(' ').slice(-1)[0]} Break`,
      price: customTotals.price,
      qty: 1,
      image: MENU_ITEMS[1].image,
      calories: customTotals.calories,
      protein: customTotals.protein,
      details: `${selectedBread.name} • ${selectedProtein.name} • ${toppingsText} • ${saucesText}`,
    };

    setCart((prev) => [...prev, customItem]);
    setBuilderAddedFlash(true);
    setTimeout(() => setBuilderAddedFlash(false), 1800);
  };

  const buildWhatsAppMessage = (): string => {
    const lines = [
      `Hi *Healthy Break Agra*,`,
      `I'd like to place a *${orderType}* order${customerName.trim() ? ` for *${customerName.trim()}*` : ''}:`,
      ``,
      ...cart.map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* x ${item.qty} — ₹${item.price * item.qty}${
            item.details ? `\n   _${item.details}_` : ''
          }`
      ),
      ``,
      `*Total: ₹${cartSummary.subtotal}* (${cartSummary.protein}g protein • ${cartSummary.calories} kcal)`,
      `Please confirm prep time.`,
    ];
    return lines.join('\n');
  };

  const handleWhatsAppCheckout = (): void => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyOrder = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#0E1F18] antialiased selection:bg-[#B4E35B] selection:text-[#0E1F18]">
      {/* --- Minimalist Architectural Header --- */}
      <header className="sticky top-0 z-40 border-b border-[#0E1F18]/10 bg-[#F6F4EE]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="group flex items-center gap-3.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0E1F18] text-xs font-black tracking-tighter text-[#B4E35B] transition-transform duration-300 group-hover:scale-105">
              HB
            </div>
            <div className="leading-none">
              <span className="block text-[15px] font-bold tracking-tight text-[#0E1F18]">
                HEALTHY BREAK
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0E1F18]/50">
                Artisan Sandwich Bar • Agra
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-9 text-[13px] font-medium tracking-wide text-[#0E1F18]/70 md:flex">
            <a href="#menu" className="transition-colors hover:text-[#0E1F18]">
              Menu
            </a>
            <a href="#builder" className="transition-colors hover:text-[#0E1F18]">
              Custom Studio
            </a>
            <a href="#craft" className="transition-colors hover:text-[#0E1F18]">
              Philosophy
            </a>
            <a href="#visit" className="transition-colors hover:text-[#0E1F18]">
              Location
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2.5 rounded-full bg-[#0E1F18] px-4 py-2 text-xs font-semibold tracking-wide text-[#F6F4EE] transition-all hover:bg-[#193529] active:scale-[0.98]"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#B4E35B]" />
            <span>Bag</span>
            {cartSummary.count > 0 && (
              <span className="ml-0.5 rounded-full bg-[#B4E35B] px-2 py-0.5 text-[11px] font-bold tabular-nums text-[#0E1F18]">
                {cartSummary.count} · ₹{cartSummary.subtotal}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* --- Editorial Hero Section --- */}
      <section className="relative overflow-hidden border-b border-[#0E1F18]/10 px-5 pb-20 pt-12 sm:px-8 lg:pb-28 lg:pt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Typography Column */}
          <div className="lg:col-span-6">
            <div className="mb-7 inline-flex items-center gap-2.5 border-b border-[#0E1F18]/20 pb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E1F18]/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0E1F18]" />
              Fatehabad Road, Agra — Est. 2026
            </div>

            <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#0E1F18] sm:text-6xl lg:text-[4.25rem]">
              Real sourdough.
              <br />
              Honest protein.
              <br />
              <span className="font-serif font-normal italic text-[#2D5A3F]">
                Zero seed oils.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-relaxed text-[#0E1F18]/70 sm:text-[17px]">
              Agra&apos;s first macro-transparent sandwich bar. We ferment our multigrain sourdough
              for 24 hours, blend dressings from hung Greek yogurt and cold-pressed olive oil, and
              weigh every portion for precision nutrition.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0E1F18] px-7 py-3.5 text-sm font-semibold text-[#F6F4EE] transition-all hover:bg-[#1A382B]"
              >
                Explore Menu
                <ArrowRight className="h-4 w-4 text-[#B4E35B]" />
              </a>
              <a
                href="#builder"
                className="inline-flex items-center gap-2 rounded-full border border-[#0E1F18]/20 bg-transparent px-7 py-3.5 text-sm font-semibold text-[#0E1F18] transition-all hover:border-[#0E1F18] hover:bg-[#0E1F18]/5"
              >
                Build Your Own
              </a>
            </div>

            {/* Minimalist Metric Bar */}
            <div className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-[#0E1F18]/12 pt-7">
              <div>
                <p className="text-2xl font-semibold tabular-nums tracking-tight text-[#0E1F18]">
                  25–38g
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#0E1F18]/55">
                  Protein / Serve
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold tabular-nums tracking-tight text-[#0E1F18]">
                  0%
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#0E1F18]/55">
                  Refined Oils
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold tabular-nums tracking-tight text-[#0E1F18]">
                  6:00 AM
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#0E1F18]/55">
                  Daily Bake
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Exploded Sandwich Showcase */}
          <div className="lg:col-span-6">
            <ExplodedSandwichCard
              onAddToCart={() => {
                addMenuItemToCart(MENU_ITEMS[1]);
                setIsCartOpen(true);
              }}
            />
          </div>
        </div>
      </section>

      {/* --- Curated Menu Section --- */}
      <section id="menu" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#0E1F18]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E1F18]/50">
              Daily Kitchen Menu
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#0E1F18] sm:text-4xl">
              Crafted fresh, weighed to the gram.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setVegOnly((prev) => !prev)}
            className={`inline-flex items-center gap-2.5 self-start rounded-full border px-4 py-2 text-xs font-semibold transition-all md:self-auto ${
              vegOnly
                ? 'border-[#0E1F18] bg-[#0E1F18] text-[#B4E35B]'
                : 'border-[#0E1F18]/15 bg-white text-[#0E1F18]/75 hover:border-[#0E1F18]/40'
            }`}
          >
            <Leaf className="h-3.5 w-3.5" />
            Pure Veg Only
          </button>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-7 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'bg-[#0E1F18] text-[#F6F4EE]'
                    : 'border border-[#0E1F18]/12 bg-white text-[#0E1F18]/70 hover:border-[#0E1F18]/35 hover:text-[#0E1F18]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Menu Grid */}
        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {filteredMenu.map((item) => {
            const qty = getItemQty(item.id);
            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0E1F18]/10 bg-white transition-all duration-300 hover:border-[#0E1F18]/25 hover:shadow-xl hover:shadow-[#0E1F18]/5"
              >
                <div>
                  {/* Photographic Header */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9E6DC]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1F18]/45 via-transparent to-transparent" />

                    {/* Veg / Non-Veg Marker */}
                    <span
                      title={item.isVeg ? 'Vegetarian' : 'Contains Egg / Chicken'}
                      className={`absolute left-3 top-3 flex h-5 w-5 items-center justify-center rounded-[4px] border bg-white/95 backdrop-blur-sm ${
                        item.isVeg ? 'border-emerald-700' : 'border-rose-700'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          item.isVeg ? 'bg-emerald-700' : 'bg-rose-700'
                        }`}
                      />
                    </span>

                    {item.badge && (
                      <span className="absolute right-3 top-3 rounded-full bg-[#0E1F18]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#B4E35B] backdrop-blur-sm">
                        {item.badge}
                      </span>
                    )}

                    {/* Subtle Macro Overlay */}
                    <div className="absolute bottom-2.5 left-3 flex items-center gap-2 text-[11px] font-semibold text-white">
                      <span>{item.protein}g Protein</span>
                      <span className="opacity-60">•</span>
                      <span>{item.calories} kcal</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="text-base font-semibold tracking-tight text-[#0E1F18]">
                      {item.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#0E1F18]/65">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Price + Add Action */}
                <div className="flex items-center justify-between border-t border-[#0E1F18]/8 px-5 py-4">
                  <span className="text-base font-semibold tabular-nums text-[#0E1F18]">
                    ₹{item.price}
                  </span>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => addMenuItemToCart(item)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0E1F18] bg-transparent px-4 py-1.5 text-xs font-semibold text-[#0E1F18] transition-all hover:bg-[#0E1F18] hover:text-[#B4E35B]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 rounded-full bg-[#0E1F18] p-1 text-[#F6F4EE]">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, -1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/15"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-[16px] text-center text-xs font-semibold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/15"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* --- Interactive Custom Sandwich Studio --- */}
      <section id="builder" className="border-y border-[#0E1F18]/10 bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E1F18]/50">
              Precision Nutrition Studio
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#0E1F18] sm:text-4xl">
              Build your own break.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0E1F18]/65">
              Customize every layer to match your exact macro targets. Your live nutrition breakdown
              updates as you select.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            {/* Left 4 Configurator Steps */}
            <div className="space-y-8 lg:col-span-8">
              {/* Step 01: Base */}
              <div className="border-t border-[#0E1F18]/12 pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#0E1F18]">
                    01 / Artisan Base
                  </h3>
                  <span className="text-xs text-[#0E1F18]/50">Select one</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {BREAD_OPTIONS.map((opt) => {
                    const active = selectedBread.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedBread(opt)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                          active
                            ? 'border-[#0E1F18] bg-[#0E1F18] text-[#F6F4EE]'
                            : 'border-[#0E1F18]/12 bg-[#F6F4EE]/50 text-[#0E1F18] hover:border-[#0E1F18]/35'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold">{opt.name}</p>
                          <p
                            className={`mt-0.5 text-[11px] tabular-nums ${
                              active ? 'text-[#B4E35B]' : 'text-[#0E1F18]/55'
                            }`}
                          >
                            {opt.calories} kcal · {opt.protein}g protein
                          </p>
                        </div>
                        <span className="text-sm font-semibold tabular-nums">₹{opt.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 02: Protein */}
              <div className="border-t border-[#0E1F18]/12 pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#0E1F18]">
                    02 / Hero Protein
                  </h3>
                  <span className="text-xs text-[#0E1F18]/50">Select one</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {PROTEIN_OPTIONS.map((opt) => {
                    const active = selectedProtein.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedProtein(opt)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                          active
                            ? 'border-[#0E1F18] bg-[#0E1F18] text-[#F6F4EE]'
                            : 'border-[#0E1F18]/12 bg-[#F6F4EE]/50 text-[#0E1F18] hover:border-[#0E1F18]/35'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold">{opt.name}</p>
                            {opt.tag && (
                              <span
                                className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                                  active
                                    ? 'bg-[#B4E35B] text-[#0E1F18]'
                                    : 'bg-[#0E1F18]/8 text-[#0E1F18]/70'
                                }`}
                              >
                                {opt.tag}
                              </span>
                            )}
                          </div>
                          <p
                            className={`mt-0.5 text-[11px] tabular-nums ${
                              active ? 'text-[#B4E35B]' : 'text-[#0E1F18]/55'
                            }`}
                          >
                            {opt.calories} kcal · {opt.protein}g protein
                          </p>
                        </div>
                        <span className="text-sm font-semibold tabular-nums">+₹{opt.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 03: Crunch */}
              <div className="border-t border-[#0E1F18]/12 pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#0E1F18]">
                    03 / Fresh Crunch &amp; Greens
                  </h3>
                  <span className="text-xs tabular-nums text-[#0E1F18]/50">
                    {selectedToppings.length} / 4 selected
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {TOPPING_OPTIONS.map((opt) => {
                    const active = selectedToppings.some((t) => t.id === opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          toggleMultiOption(opt, selectedToppings, setSelectedToppings, 4)
                        }
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                          active
                            ? 'border-[#0E1F18] bg-[#0E1F18] text-[#B4E35B]'
                            : 'border-[#0E1F18]/15 bg-white text-[#0E1F18]/80 hover:border-[#0E1F18]/40'
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" />}
                        <span>{opt.name}</span>
                        <span className="tabular-nums opacity-65">+₹{opt.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 04: Dressings */}
              <div className="border-t border-[#0E1F18]/12 pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#0E1F18]">
                    04 / House Dressings
                  </h3>
                  <span className="text-xs tabular-nums text-[#0E1F18]/50">
                    {selectedSauces.length} / 2 selected
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {SAUCE_OPTIONS.map((opt) => {
                    const active = selectedSauces.some((s) => s.id === opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleMultiOption(opt, selectedSauces, setSelectedSauces, 2)}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                          active
                            ? 'border-[#0E1F18] bg-[#0E1F18] text-[#B4E35B]'
                            : 'border-[#0E1F18]/15 bg-white text-[#0E1F18]/80 hover:border-[#0E1F18]/40'
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" />}
                        <span>{opt.name}</span>
                        <span className="tabular-nums opacity-65">+₹{opt.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Sticky Nutrition Ticket */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl bg-[#0E1F18] p-7 text-[#F6F4EE] shadow-2xl shadow-[#0E1F18]/15">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B4E35B]">
                      Nutrition Ticket
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">Custom Build</h3>
                  </div>
                  <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                    Live Macros
                  </span>
                </div>

                {/* Live Macro Bars */}
                <div className="my-6 space-y-4">
                  <div>
                    <div className="mb-1.5 flex justify-between text-xs">
                      <span className="text-white/65">Protein</span>
                      <span className="font-semibold tabular-nums text-[#B4E35B]">
                        {customTotals.protein}g
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#B4E35B] transition-all duration-300"
                        style={{ width: `${Math.min(100, (customTotals.protein / 45) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between text-xs">
                      <span className="text-white/65">Calories</span>
                      <span className="font-semibold tabular-nums">{customTotals.calories} kcal</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-white/80 transition-all duration-300"
                        style={{ width: `${Math.min(100, (customTotals.calories / 750) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between text-xs">
                      <span className="text-white/65">Carbohydrates</span>
                      <span className="font-semibold tabular-nums">{customTotals.carbs}g</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-white/45 transition-all duration-300"
                        style={{ width: `${Math.min(100, (customTotals.carbs / 70) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Summary Lines */}
                <div className="space-y-2.5 border-y border-white/10 py-5 text-xs">
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Base</span>
                    <span className="text-right font-medium">{selectedBread.name}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Protein</span>
                    <span className="text-right font-medium">{selectedProtein.name}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Crunch</span>
                    <span className="text-right font-medium">
                      {selectedToppings.length > 0
                        ? selectedToppings.map((t) => t.name).join(', ')
                        : 'None'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Dressings</span>
                    <span className="text-right font-medium">
                      {selectedSauces.length > 0
                        ? selectedSauces.map((s) => s.name).join(', ')
                        : 'None'}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-widest text-white/55">Total</span>
                  <span className="text-3xl font-semibold tabular-nums text-[#B4E35B]">
                    ₹{customTotals.price}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={addCustomSandwichToCart}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#B4E35B] py-3.5 text-xs font-bold uppercase tracking-wider text-[#0E1F18] transition-all hover:bg-[#c5ee74] active:scale-[0.98]"
                >
                  {builderAddedFlash ? (
                    <>
                      <Check className="h-4 w-4" /> Added to Bag
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" /> Add Custom Sandwich
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Philosophy / Craft Section (Editorial Grid) --- */}
      <section id="craft" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E1F18]/50">
            The Healthy Break Standard
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#0E1F18] sm:text-4xl">
            Clean ingredients, obsessed over daily.
          </h2>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[#0E1F18]/12 bg-[#0E1F18]/12 sm:grid-cols-2 lg:grid-cols-4">
          {CRAFT_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="flex flex-col justify-between bg-[#F6F4EE] p-8 transition-colors hover:bg-white"
            >
              <span className="font-mono text-xs font-semibold text-[#0E1F18]/40">
                {pillar.number}
              </span>
              <div className="mt-12">
                <h3 className="text-lg font-semibold tracking-tight text-[#0E1F18]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#0E1F18]/65">{pillar.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- Visit Us in Agra Section --- */}
      <section id="visit" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="overflow-hidden rounded-3xl bg-[#0E1F18] p-8 text-[#F6F4EE] sm:p-14 lg:p-16">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B4E35B]">
                Agra Flagship Kitchen
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Drop by or order ahead on WhatsApp.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/65">
                Skip the wait—assemble your bag right here and send it straight to our kitchen for
                express counter pickup or local Agra delivery.
              </p>

              <div className="mt-9 space-y-4 border-t border-white/10 pt-8 text-sm text-white/85">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B4E35B]" />
                  <span>{SHOP_ADDRESS}</span>
                </div>
                <div className="flex items-center gap-3.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#B4E35B]" />
                  <span>{SHOP_HOURS}</span>
                </div>
                <div className="flex items-center gap-3.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#B4E35B]" />
                  <span className="tabular-nums">
                    +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 7)}{' '}
                    {WHATSAPP_NUMBER.slice(7)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-5">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="flex items-center justify-center gap-2.5 rounded-full bg-[#B4E35B] px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#0E1F18] transition hover:bg-[#c5ee74]"
              >
                <ShoppingBag className="h-4 w-4" />
                Open Order Bag {cartSummary.count > 0 ? `(${cartSummary.count})` : ''}
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#F6F4EE] transition hover:border-white/45 hover:bg-white/5"
              >
                <span>Bulk &amp; Office Catering</span>
                <ArrowUpRight className="h-4 w-4 text-[#B4E35B]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- Minimal Footer --- */}
      <footer className="border-t border-[#0E1F18]/10 bg-[#F6F4EE] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-xs text-[#0E1F18]/55 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Healthy Break Agra. All rights reserved.</p>
          <p>Baked fresh daily · Zero seed oils · 100% macro-transparent</p>
        </div>
      </footer>

      {/* --- Slide-Over Order Bag Drawer --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#0E1F18]/55 backdrop-blur-sm transition-opacity"
          />

          <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F6F4EE] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#0E1F18]/10 px-6 py-5">
              <div>
                <h2 className="text-base font-semibold tracking-tight text-[#0E1F18]">
                  Order Bag
                </h2>
                <p className="mt-0.5 text-xs tabular-nums text-[#0E1F18]/55">
                  {cartSummary.count} {cartSummary.count === 1 ? 'item' : 'items'} ·{' '}
                  {cartSummary.protein}g protein total
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0E1F18]/15 bg-white text-[#0E1F18] transition hover:bg-[#0E1F18] hover:text-white"
                aria-label="Close bag"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#0E1F18]/15 bg-white text-[#0E1F18]/50">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-[#0E1F18]">Your bag is empty</p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#0E1F18]/60">
                    Select a signature sandwich or build your own in the Custom Studio to start your
                    WhatsApp order.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 rounded-full bg-[#0E1F18] px-6 py-2.5 text-xs font-semibold text-[#F6F4EE]"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#0E1F18]/10 bg-white p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-12 w-12 shrink-0 rounded-lg object-cover"
                          />
                          <div>
                            <p className="text-sm font-semibold text-[#0E1F18]">{item.name}</p>
                            <p className="mt-0.5 text-[11px] tabular-nums text-[#0E1F18]/55">
                              {item.protein}g protein · {item.calories} kcal
                            </p>
                            {item.details && (
                              <p className="mt-1 text-[11px] leading-relaxed text-[#0E1F18]/65">
                                {item.details}
                              </p>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, -item.qty)}
                          className="text-[#0E1F18]/35 transition hover:text-rose-600"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between border-t border-[#0E1F18]/8 pt-3">
                        <span className="text-sm font-semibold tabular-nums text-[#0E1F18]">
                          ₹{item.price * item.qty}
                        </span>
                        <div className="flex items-center gap-2 rounded-full border border-[#0E1F18]/12 bg-[#F6F4EE] p-0.5">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0E1F18]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[18px] text-center text-xs font-semibold tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0E1F18]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Order Mode & Name */}
                  <div className="rounded-xl border border-[#0E1F18]/10 bg-white p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0E1F18]/55">
                      Fulfillment
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {(['Pickup', 'Delivery'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setOrderType(mode)}
                          className={`rounded-lg py-2 text-xs font-semibold transition ${
                            orderType === mode
                              ? 'bg-[#0E1F18] text-[#B4E35B]'
                              : 'bg-[#F6F4EE] text-[#0E1F18]/70'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name (optional)"
                      className="mt-3 w-full rounded-lg border border-[#0E1F18]/15 bg-[#F6F4EE]/60 px-3.5 py-2.5 text-xs text-[#0E1F18] placeholder:text-[#0E1F18]/40 focus:border-[#0E1F18] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#0E1F18]/10 bg-white px-6 py-5">
                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#0E1F18]/55">
                      Estimated Total
                    </p>
                    <p className="text-2xl font-semibold tabular-nums text-[#0E1F18]">
                      ₹{cartSummary.subtotal}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="rounded-full border border-[#0E1F18]/15 px-3.5 py-1.5 text-xs font-semibold text-[#0E1F18] transition hover:bg-[#F6F4EE]"
                  >
                    {copiedOrder ? 'Copied' : 'Copy Summary'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppCheckout}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0E1F18] py-3.5 text-xs font-bold uppercase tracking-wider text-[#B4E35B] transition hover:bg-[#193529]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Order via WhatsApp
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}