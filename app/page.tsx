'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Menu, Minus, Plus, Trash2, X } from 'lucide-react';
import { useLenis } from 'lenis/react';
import SandwichHero from './component/SandwichHero';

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
const SHOP_ADDRESS = 'Fatehabad Road, Agra (full address coming soon)';
const SHOP_HOURS = 'Daily, 8:00 AM – 10:30 PM';

const BRAND = 'Healthy Break';

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#story', label: 'Story' },
  { href: '#locations', label: 'Locations' },
];

// Replace with the real profile URLs
const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/',
    path: 'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm4.5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.2-1.3h.01',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/',
    path: 'M14 21v-7.5h3l.6-3.5H14V7.8c0-1 .5-1.8 1.9-1.8h1.8V3.1A15 15 0 0 0 15.2 3C12.500 3 10.500 4.600 10.500 7.400V10H7.500v3.500h3V21',
  },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    path: 'M3 21l1.700-5A8.800 8.800 0 1 1 8 19.400L3 21Zm6-12.500c0 3.600 2.900 6.500 6.500 6.500l.500-2-2-1-1 1c-1-.500-1.500-1-2-2l1-1-1-2-2 .500Z',
  },
];

// --- Curated Menu Data with Editorial Photography ---

const MENU_ITEMS: MenuItem[] = [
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
      'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&w=900&q=80',
    description:
      'Smashed Hass avocado, house-ground walnut basil pesto, heirloom tomatoes, and hydroponic microgreens on 72-hour sourdough.',
    ingredients: ['Sourdough', 'Hass Avocado', 'Walnut Pesto', 'Microgreens'],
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
      'https://images.unsplash.com/photo-1529589510304-b7e994a92f60?auto=format&fit=crop&w=900&q=80',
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

const CRAFT_STEPS = [
  {
    title: 'Ferment',
    body: 'Our sourdough gets 72 hours. The long rise is where the blistered crust and the tang come from.',
    image: '/layer-bread-top.png',
    focus: '50% 85%',
  },
  {
    title: 'Smoke',
    body: 'Meats are smoked in-house, folded by hand and laid under aged cheddar.',
    image: '/file_data_c0e281_1.png',
    focus: '50% 45%',
  },
  {
    title: 'Slice',
    body: 'Tomatoes, onions and leaves come from local farms and are cut when you order.',
    image: '/uploaded_file_5d00ab_5.png',
    focus: '50% 65%',
  },
  {
    title: 'Grill',
    body: 'Butter on the outside, open flame underneath, until the bars are dark and the cheese gives.',
    image: '/17660696797902808126.png',
    focus: '50% 5%',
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
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>('');
  const [orderType, setOrderType] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [copiedOrder, setCopiedOrder] = useState<boolean>(false);

  const lenis = useLenis();

  // Close the bag on Escape and stop the page scrolling behind it
  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    lenis?.stop();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [isCartOpen, lenis]);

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
      image: MENU_ITEMS[0].image,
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
      `Hi *${BRAND}*,`,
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

  // There is no mailing-list backend yet, so the sign-up goes to the shop on WhatsApp
  const handleNewsletter = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get('email') ?? '');
    const text = encodeURIComponent(`Hi ${BRAND}, please add ${email} to your newsletter.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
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

  const preOrderHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi ${BRAND}, I'd like to pre-order the signature ham and cheddar panini.`
  )}`;
  const phoneDisplay = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`;
  const isFullGrid = activeCategory === 'All' && !vegOnly;

  const builderGroups = [
    { title: 'Bread', hint: 'Pick one', options: BREAD_OPTIONS, picked: [selectedBread], pick: setSelectedBread, max: 1 },
    { title: 'Protein', hint: 'Pick one', options: PROTEIN_OPTIONS, picked: [selectedProtein], pick: setSelectedProtein, max: 1 },
    {
      title: 'Toppings',
      hint: `${selectedToppings.length} of 4`,
      options: TOPPING_OPTIONS,
      picked: selectedToppings,
      pick: (opt: BuilderOption) => toggleMultiOption(opt, selectedToppings, setSelectedToppings, 4),
      max: 4,
    },
    {
      title: 'Dressing',
      hint: `${selectedSauces.length} of 2`,
      options: SAUCE_OPTIONS,
      picked: selectedSauces,
      pick: (opt: BuilderOption) => toggleMultiOption(opt, selectedSauces, setSelectedSauces, 2),
      max: 2,
    },
  ];

  return (
    <div className="bg-black text-ivory selection:bg-zest selection:text-black">
      {/* --- Navigation --- */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-zest/25 bg-black/60 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1500px] items-center justify-between px-5 sm:px-10">
          {/* The wordmark is dark green, so it always sits on the brand lime */}
          <a href="#top" className="flex h-full items-center bg-zest px-4 sm:px-5">
            <Image src="/logo-wordmark.png" alt="Healthy Break" width={960} height={350} loading="eager" sizes="140px" className="h-11 w-auto sm:h-12" />
          </a>
          <nav aria-label="Main" className="hidden gap-10 md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="py-2 text-[15px] font-medium transition-colors hover:text-zest">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="h-11 bg-zest px-5 text-[15px] font-semibold tabular-nums text-black transition-colors hover:bg-sun"
            >
              Order Online{cartSummary.count > 0 && ` (${cartSummary.count})`}
            </button>
            <button
              type="button"
              onClick={() => setIsNavOpen((prev) => !prev)}
              aria-expanded={isNavOpen}
              aria-controls="mobile-nav"
              aria-label={isNavOpen ? 'Close menu' : 'Open menu'}
              className="flex h-11 w-11 items-center justify-center md:hidden"
            >
              {isNavOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {isNavOpen && (
          <nav id="mobile-nav" aria-label="Main" className="bg-black px-5 pb-6 pt-2 md:hidden">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsNavOpen(false)} className="block py-2.5 font-display text-3xl font-semibold">
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <SandwichHero preOrderHref={preOrderHref} />

        {/* --- Signature builds --- */}
        <section id="menu" className="relative bg-gradient-to-b from-black to-char pb-28 pt-28">
          <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
            <h2 className="font-display text-[clamp(3rem,8.5vw,8rem)] font-bold leading-[0.92] tracking-[-0.02em]">
              Our Signature <span className="text-zest">Builds</span>
            </h2>

            <div className="mt-12 flex flex-col justify-between gap-5 border-b border-ivory/20 lg:flex-row lg:items-end">
              <div className="-mx-5 flex gap-7 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                    className={`-mb-px shrink-0 border-b-2 py-4 font-medium transition-colors ${
                      activeCategory === category ? 'border-zest text-zest' : 'border-transparent text-ash hover:text-ivory'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <label className="flex cursor-pointer items-center gap-3 py-4 font-medium">
                <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="h-5 w-5 accent-zest" />
                Vegetarian only
              </label>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:auto-rows-[21rem] lg:grid-cols-4">
              {filteredMenu.map((item, i) => {
                const qty = getItemQty(item.id);
                const isLead = isFullGrid && i === 0;
                const isWide = isFullGrid && i === filteredMenu.length - 1;
                return (
                  <article
                    key={item.id}
                    className={`group relative min-h-[23rem] overflow-hidden bg-crust lg:min-h-0 ${
                      isLead ? 'sm:col-span-2 lg:row-span-2' : isWide ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes={isLead || isWide ? '(min-width: 1024px) 720px, 100vw' : '(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw'}
                      className="object-cover brightness-[0.68] transition duration-700 ease-out group-hover:scale-[1.07] group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 via-40% to-transparent" />
                    <span
                      role="img"
                      aria-label={item.isVeg ? 'Vegetarian' : 'Contains egg or chicken'}
                      className={`absolute left-4 top-4 flex h-5 w-5 items-center justify-center border-2 bg-white ${item.isVeg ? 'border-emerald-700' : 'border-rose-700'}`}
                    >
                      <span className={`h-2 w-2 rounded-full ${item.isVeg ? 'bg-emerald-700' : 'bg-rose-700'}`} />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className={`font-display font-semibold leading-[1.05] ${isLead ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>{item.name}</h3>
                      <p className="mt-2 text-sm text-ivory/85">
                        {item.protein}g protein, {item.calories} kcal
                      </p>
                      {/* Ingredients slide open on hover; always visible on touch */}
                      <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-focus-within:grid-rows-[1fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr]">
                        <p className="overflow-hidden text-sm leading-relaxed text-ivory/85">
                          <span className="block pt-2">{isLead || isWide ? item.description : item.ingredients.join(', ')}</span>
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-xl font-semibold tabular-nums">₹{item.price}</span>
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => addMenuItemToCart(item)}
                            aria-label={`Add ${item.name} to order`}
                            className="h-11 bg-ivory px-5 font-semibold text-black transition-colors hover:bg-sun"
                          >
                            Add
                          </button>
                        ) : (
                          <Stepper name={item.name} qty={qty} onChange={(delta) => updateCartQty(item.id, delta)} />
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- Craft process --- */}
        <section id="story" className="overflow-hidden bg-leaf py-28">
          <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
            <h2 className="max-w-5xl font-display text-[clamp(2.6rem,6.5vw,6rem)] font-bold leading-[0.95] tracking-[-0.02em]">
              Three days of work. <span className="text-zest">Gone in ten bites.</span>
            </h2>
            <ol className="mt-16">
              {CRAFT_STEPS.map((step, i) => (
                <li key={step.title} className="grid items-center gap-x-16 gap-y-2 border-t border-ivory/15 py-10 lg:grid-cols-2">
                  <div className={i % 2 ? 'lg:order-2' : ''}>
                    <h3 className="font-display text-4xl font-semibold sm:text-6xl">{step.title}</h3>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-ivory/90">{step.body}</p>
                  </div>
                  <div className={`relative aspect-[2.3/1] ${i % 2 ? 'lg:-ml-16' : 'lg:-mr-16'}`}>
                    <Image src={step.image} alt="" fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" style={{ objectPosition: step.focus }} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* --- Builder --- */}
        <section id="builder" className="bg-zest py-24 text-black">
          <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
            <h2 className="font-display text-[clamp(2.6rem,6.5vw,6rem)] font-bold leading-[0.95] tracking-[-0.02em]">Build your own break</h2>
            <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
              {builderGroups.map((group) => (
                <fieldset key={group.title} className="min-w-0">
                  <legend className="flex w-full items-baseline justify-between border-b-2 border-black pb-3">
                    <span className="font-display text-2xl font-bold">{group.title}</span>
                    <span className="text-sm font-medium">{group.hint}</span>
                  </legend>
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
                        className={`flex w-full items-center justify-between gap-3 border-b border-black/25 px-3 py-3.5 text-left font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                          active ? 'bg-black text-ivory' : 'enabled:hover:bg-black/10'
                        }`}
                      >
                        <span>{opt.name}</span>
                        <span className="tabular-nums">₹{opt.price}</span>
                      </button>
                    );
                  })}
                </fieldset>
              ))}
            </div>
            <div className="mt-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <p className="text-xl font-medium tabular-nums" aria-live="polite">
                {customTotals.protein}g protein, {customTotals.calories} kcal, {customTotals.carbs}g carbs
              </p>
              <button
                type="button"
                onClick={addCustomSandwichToCart}
                className="bg-black px-10 py-5 text-lg font-semibold tabular-nums text-ivory transition-colors hover:bg-ivory hover:text-black"
              >
                {builderAddedFlash ? 'Added to your order' : `Add for ₹${customTotals.price}`}
              </button>
            </div>
          </div>
        </section>

        {/* --- Locations --- */}
        <section id="locations" className="bg-black py-28">
          <div className="mx-auto grid max-w-[1500px] items-end gap-12 px-5 sm:px-10 lg:grid-cols-[1.6fr_1fr]">
            <h2 className="font-display text-[clamp(2.6rem,6.5vw,6rem)] font-bold leading-[0.95] tracking-[-0.02em]">
              Find the grill on <span className="text-zest">Fatehabad Road</span>
            </h2>
            <div className="text-lg leading-relaxed">
              <p>{SHOP_ADDRESS}</p>
              <p className="text-ash">{SHOP_HOURS}</p>
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="mt-4 inline-block font-semibold tabular-nums text-zest hover:underline">
                {phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-zest pb-10 text-black pt-16">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <h2 className="font-semibold">Opening hours</h2>
              <p className="mt-3 text-black/80">{SHOP_HOURS}</p>
            </div>
            <div>
              <h2 className="font-semibold">Follow us</h2>
              <div className="mt-3 flex gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center border border-black/60 transition-colors hover:bg-black hover:text-zest"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
            <form onSubmit={handleNewsletter}>
              <label htmlFor="newsletter" className="font-semibold">
                New builds, first
              </label>
              <div className="mt-3 flex">
                <input
                  id="newsletter"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-12 min-w-0 flex-1 border border-black/60 bg-transparent px-4 placeholder:text-black/80"
                />
                <button type="submit" className="bg-black px-5 font-semibold text-ivory transition-colors hover:bg-leaf">
                  Sign up
                </button>
              </div>
              <p className="mt-2 text-sm text-black/80">Opens WhatsApp to confirm with us.</p>
            </form>
          </div>
          <Image src="/logo-wordmark.png" alt="Healthy Break" width={960} height={350} sizes="(min-width: 1024px) 900px, 92vw" className="mx-auto mt-20 h-auto w-full max-w-[900px]" />
          <p className="mt-10 text-sm text-black/80">
            © {new Date().getFullYear()} {BRAND}
          </p>
        </div>
      </footer>

      {/* --- Order drawer --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" data-lenis-prevent>
          <div onClick={() => setIsCartOpen(false)} className="fixed inset-0 bg-black/75" />
          <aside role="dialog" aria-modal="true" aria-labelledby="bag-title" className="drawer-in relative flex h-full w-full max-w-md flex-col bg-char">
            <div className="flex items-center justify-between border-b border-ivory/15 px-6 py-5">
              <h2 id="bag-title" className="font-display text-3xl font-bold">
                Your order
              </h2>
              <button type="button" autoFocus onClick={() => setIsCartOpen(false)} aria-label="Close order" className="flex h-11 w-11 items-center justify-center hover:text-zest">
                <X className="h-6 w-6" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-start justify-center px-6">
                <p className="font-display text-3xl font-semibold leading-tight">Nothing on the grill yet.</p>
                <p className="mt-3 text-ash">Add a signature build, or build your own.</p>
                <a href="#menu" onClick={() => setIsCartOpen(false)} className="mt-7 bg-zest px-7 py-4 font-semibold text-black hover:bg-sun">
                  View Menu
                </a>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6">
                  <ul className="divide-y divide-ivory/15">
                    {cart.map((item) => (
                      <li key={item.id} className="py-5">
                        <div className="flex justify-between gap-4 text-lg font-semibold">
                          <p>{item.name}</p>
                          <span className="tabular-nums">₹{item.price * item.qty}</span>
                        </div>
                        {item.details && <p className="mt-1 text-sm leading-relaxed text-ash">{item.details}</p>}
                        <div className="mt-3 flex items-center justify-between">
                          <Stepper name={item.name} qty={item.qty} onChange={(delta) => updateCartQty(item.id, delta)} />
                          <button type="button" onClick={() => updateCartQty(item.id, -item.qty)} aria-label={`Remove ${item.name}`} className="flex h-11 w-11 items-center justify-center text-ash hover:text-zest">
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-ivory/15 py-6">
                    <div className="grid grid-cols-2">
                      {(['Pickup', 'Delivery'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          aria-pressed={orderType === mode}
                          onClick={() => setOrderType(mode)}
                          className={`border border-ivory/30 py-3 font-semibold ${orderType === mode ? 'bg-ivory text-black' : 'hover:text-zest'}`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                    <label className="mt-5 block text-sm font-medium">
                      Your name (optional)
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        autoComplete="name"
                        className="mt-2 h-12 w-full border border-ivory/40 bg-transparent px-4 text-base"
                      />
                    </label>
                  </div>
                </div>
                <div className="border-t border-ivory/15 px-6 py-5">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-2xl font-semibold tabular-nums">₹{cartSummary.subtotal}</p>
                    <button type="button" onClick={handleCopyOrder} className="py-2 text-sm font-medium text-ash hover:text-ivory">
                      {copiedOrder ? 'Copied' : 'Copy order'}
                    </button>
                  </div>
                  <button type="button" onClick={handleWhatsAppCheckout} className="w-full bg-zest py-4 text-lg font-semibold text-black transition-colors hover:bg-sun">
                    Order on WhatsApp
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

function Stepper({ name, qty, onChange }: { name: string; qty: number; onChange: (delta: number) => void }) {
  return (
    <div className="flex h-11 items-center bg-berry text-white">
      <button type="button" onClick={() => onChange(-1)} aria-label={`Decrease quantity of ${name}`} className="flex h-11 w-11 items-center justify-center hover:bg-black/15">
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-6 text-center font-semibold tabular-nums">{qty}</span>
      <button type="button" onClick={() => onChange(1)} aria-label={`Increase quantity of ${name}`} className="flex h-11 w-11 items-center justify-center hover:bg-black/15">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
