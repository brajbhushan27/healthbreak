'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, Minus, Navigation, Plus, Trash2, X } from 'lucide-react';
import { useLenis } from 'lenis/react';
import BreakBuilder from './component/BreakBuilder';
import CraftTimeline from './component/CraftTimeline';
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

const DIRECTIONS_URL = 'https://www.google.com/maps/search/?api=1&query=Fatehabad+Road%2C+Agra';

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
    shift: '-20.6%',
  },
  {
    title: 'Smoke',
    body: 'Meats are smoked in-house, folded by hand and laid under aged cheddar.',
    image: '/file_data_c0e281_1.png',
    shift: '3%',
  },
  {
    title: 'Slice',
    body: 'Tomatoes, onions and leaves come from local farms and are cut when you order.',
    image: '/uploaded_file_5d00ab_5.png',
    shift: '-7.5%',
  },
  {
    title: 'Grill',
    body: 'Butter on the outside, open flame underneath, until the bars are dark and the cheese gives.',
    image: '/17660696797902808126.png',
    shift: '22.4%',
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
  const [isBarHidden, setIsBarHidden] = useState<boolean>(true);
  const [customerName, setCustomerName] = useState<string>('');
  const [orderType, setOrderType] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [copiedOrder, setCopiedOrder] = useState<boolean>(false);

  const lenis = useLenis();

  // The hero CTA and the builder's own summary bar live at the bottom of the
  // screen, so the mobile order bar steps aside while either one is there.
  useEffect(() => {
    const covering = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? covering.add(e.target) : covering.delete(e.target)));
        setIsBarHidden(covering.size > 0);
      },
      { rootMargin: '-88% 0px 0px 0px' }
    );
    ['top', 'builder'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Filtering changes the page height above the scroll-linked timeline
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [activeCategory, vegOnly]);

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
    { title: 'Bread', options: BREAD_OPTIONS, picked: [selectedBread], pick: setSelectedBread, max: 1 },
    { title: 'Protein', options: PROTEIN_OPTIONS, picked: [selectedProtein], pick: setSelectedProtein, max: 1 },
    {
      title: 'Toppings',
      options: TOPPING_OPTIONS,
      picked: selectedToppings,
      pick: (opt: BuilderOption) => toggleMultiOption(opt, selectedToppings, setSelectedToppings, 4),
      max: 4,
    },
    {
      title: 'Dressing',
      options: SAUCE_OPTIONS,
      picked: selectedSauces,
      pick: (opt: BuilderOption) => toggleMultiOption(opt, selectedSauces, setSelectedSauces, 2),
      max: 2,
    },
  ];

  return (
    <div className="overflow-x-clip bg-canvas text-ivory selection:bg-zest selection:text-black">
      {/* --- Navigation --- */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-zest/25 bg-black/60 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1500px] items-center justify-between px-5 sm:px-10">
          {/* The wordmark is dark green, so it always sits on the brand lime */}
          <a href="#top" className="flex h-full items-center bg-zest px-4 sm:px-5">
            <Image src="/brandlogo.png" alt="Healthy Break" width={960} height={350} loading="eager" sizes="140px" className="h-11 w-auto sm:h-12" />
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
              className="h-11 whitespace-nowrap bg-zest px-4 text-[15px] sm:px-5 font-semibold tabular-nums text-black transition-colors hover:bg-sun"
            >
              Order<span className="hidden sm:inline"> Online</span>
              {cartSummary.count > 0 && ` (${cartSummary.count})`}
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
        <section
          id="menu"
          className="bg-canvas bg-[radial-gradient(70%_45%_at_85%_12%,rgba(22,51,34,0.55),transparent),radial-gradient(50%_40%_at_0%_90%,rgba(217,119,6,0.07),transparent)] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
            <h2 className="font-display text-[clamp(2.75rem,8vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.02em]">
              Our Signature <span className="text-zest">Builds</span>
            </h2>

            <div className="mt-10 flex flex-col justify-between gap-3 border-b border-white/10 lg:mt-14 lg:flex-row lg:items-end">
              <div className="-mx-5 flex gap-7 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-12 shrink-0 border-b-2 text-[15px] font-medium transition active:scale-95 ${
                      activeCategory === category ? 'border-zest text-zest' : 'border-transparent text-ash hover:text-ivory'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <label className="flex min-h-12 cursor-pointer items-center gap-3 text-[15px] font-medium">
                <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="h-5 w-5 accent-zest" />
                Vegetarian only
              </label>
            </div>

            {/* Phones: one featured card, then a snap carousel. Larger screens: a bento grid. */}
            <div className={`mt-8 sm:grid sm:grid-cols-2 sm:gap-4 lg:auto-rows-[22rem] ${isFullGrid ? 'lg:grid-cols-4' : filteredMenu.length < 3 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}>
              {filteredMenu.slice(0, 1).map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  qty={getItemQty(item.id)}
                  onAdd={() => addMenuItemToCart(item)}
                  onChange={(delta) => updateCartQty(item.id, delta)}
                  size={isFullGrid ? 'lead' : 'regular'}
                  className={`h-[27rem] ${isFullGrid ? 'sm:col-span-2 lg:row-span-2' : ''}`}
                />
              ))}
              <div
                key={`${activeCategory}-${vegOnly}`}
                className="-mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:contents"
              >
                {filteredMenu.slice(1).map((item, i, rest) => {
                  const isWide = isFullGrid && i === rest.length - 1;
                  return (
                    <MenuCard
                      key={item.id}
                      item={item}
                      qty={getItemQty(item.id)}
                      onAdd={() => addMenuItemToCart(item)}
                      onChange={(delta) => updateCartQty(item.id, delta)}
                      size={isWide ? 'wide' : 'regular'}
                      className={`h-[23rem] w-[74vw] shrink-0 snap-start sm:w-auto ${isWide ? 'sm:col-span-2' : ''}`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* --- Craft process --- */}
        <section id="story" className="bg-gradient-to-b from-canvas via-pine to-canvas py-20 lg:py-28">
          <div className="mx-auto max-w-[1300px] px-5 sm:px-10">
            <h2 className="font-display text-[clamp(2.5rem,6.5vw,6rem)] font-bold leading-[0.98] tracking-[-0.02em]">
              Three days of work. <span className="text-zest lg:block">Gone in ten bites.</span>
            </h2>
            <CraftTimeline steps={CRAFT_STEPS} />
          </div>
        </section>

        {/* --- Builder --- */}
        <section
          id="builder"
          className="bg-canvas bg-[radial-gradient(60%_50%_at_15%_20%,rgba(68,84,28,0.35),transparent),radial-gradient(55%_55%_at_90%_80%,rgba(22,51,34,0.6),transparent)] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1500px] px-3 sm:px-10">
            <div className="px-2 sm:px-0">
              <h2 className="font-display text-[clamp(2.5rem,6.5vw,6rem)] font-bold leading-[0.98] tracking-[-0.02em]">
                Build your own <span className="text-zest">break</span>
              </h2>
            </div>
            <BreakBuilder groups={builderGroups} totals={customTotals} added={builderAddedFlash} onAdd={addCustomSandwichToCart} />
          </div>
        </section>

        {/* --- Locations --- */}
        <section
          id="locations"
          className="bg-canvas bg-[radial-gradient(50%_60%_at_80%_50%,rgba(22,51,34,0.45),transparent)] py-20 lg:py-28"
        >
          <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="font-display text-[clamp(2.5rem,5.4vw,5rem)] font-bold leading-[1] tracking-[-0.02em]">
                Find the grill on <span className="text-zest">Fatehabad Road</span>
              </h2>
              <dl className="mt-10 divide-y divide-white/10 border-y border-white/10 text-base lg:text-lg">
                {[
                  { label: 'Address', value: SHOP_ADDRESS },
                  { label: 'Hours', value: SHOP_HOURS },
                ].map((row) => (
                  <div key={row.label} className="grid grid-cols-[5.5rem_1fr] gap-4 py-4">
                    <dt className="text-ash">{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[5.5rem_1fr] items-center gap-4 py-1.5">
                  <dt className="text-ash">Phone</dt>
                  <dd>
                    <a href={`tel:+${WHATSAPP_NUMBER}`} className="inline-flex min-h-11 items-center tabular-nums hover:text-zest">
                      {phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-13 items-center gap-2.5 rounded-xl bg-zest px-7 font-bold text-black transition hover:bg-sun active:scale-95"
              >
                <Navigation className="h-[18px] w-[18px]" />
                Get Directions
              </a>
            </div>
            <MapPreview />
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className={`border-t border-white/10 bg-canvas pt-16 lg:pt-20 ${cartSummary.count > 0 ? 'pb-28 md:pb-10' : 'pb-10'}`}>
        <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr_1.4fr]">
            <div>
              <h2 className="font-semibold">Opening hours</h2>
              <p className="mt-4 text-ash">{SHOP_HOURS}</p>
            </div>
            <div>
              <h2 className="font-semibold">Follow us</h2>
              <div className="mt-4 flex gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 transition hover:border-zest hover:text-zest active:scale-95"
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
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  id="newsletter"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-12 min-w-0 rounded-xl border border-white/20 bg-white/[0.03] px-4 text-base placeholder:text-ash sm:flex-1"
                />
                <button type="submit" className="h-12 rounded-xl border border-zest px-7 font-semibold text-zest transition hover:bg-zest hover:text-black active:scale-95">
                  Sign up
                </button>
              </div>
              <p className="mt-3 text-sm text-ash">Opens WhatsApp to confirm with us.</p>
            </form>
          </div>

          <p className="mt-20 whitespace-nowrap font-display text-[12.6vw] sm:text-[13.2vw] font-bold leading-none tracking-[-0.03em] text-zest min-[1500px]:text-[204px]">
            {BRAND}
          </p>
          <div className="mt-10 flex items-center justify-between gap-6 border-t border-white/10 pt-8">
            <a href="#top" className="rounded-xl bg-zest px-4 py-2.5 transition active:scale-95">
              <Image src="/logo-wordmark.png" alt="Healthy Break, back to top" width={960} height={350} sizes="140px" className="h-11 w-auto" />
            </a>
            <p className="text-right text-sm text-ash">
              © {new Date().getFullYear()} {BRAND}
            </p>
          </div>
        </div>
      </footer>

      {/* --- Mobile order bar --- */}
      {cartSummary.count > 0 && !isCartOpen && !isBarHidden && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="fixed inset-x-4 bottom-4 z-30 flex min-h-14 items-center gap-3 rounded-2xl border border-zest/40 bg-[#0a100c]/95 pl-4 pr-5 font-semibold shadow-[0_12px_40px_rgba(0,0,0,0.7)] backdrop-blur-xl transition active:scale-95 md:hidden"
        >
          <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-berry px-2 text-sm tabular-nums text-white">{cartSummary.count}</span>
          View order
          <span className="ml-auto text-lg font-bold tabular-nums text-zest">₹{cartSummary.subtotal}</span>
        </button>
      )}

      {/* --- Order drawer --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" data-lenis-prevent>
          <div onClick={() => setIsCartOpen(false)} className="fixed inset-0 bg-black/75" />
          <aside role="dialog" aria-modal="true" aria-labelledby="bag-title" className="drawer-in relative flex h-full w-full max-w-md flex-col bg-[#0b100d]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <h2 id="bag-title" className="font-display text-3xl font-bold">
                Your order
              </h2>
              <button type="button" autoFocus onClick={() => setIsCartOpen(false)} aria-label="Close order" className="flex h-11 w-11 items-center justify-center transition active:scale-95 hover:text-zest">
                <X className="h-6 w-6" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-start justify-center px-6">
                <p className="font-display text-3xl font-semibold leading-tight">Nothing on the grill yet.</p>
                <p className="mt-3 text-ash">Add a signature build, or build your own.</p>
                <a href="#menu" onClick={() => setIsCartOpen(false)} className="mt-7 rounded-xl bg-zest transition active:scale-95 px-7 py-4 font-semibold text-black hover:bg-sun">
                  View Menu
                </a>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6">
                  <ul className="divide-y divide-white/10">
                    {cart.map((item) => (
                      <li key={item.id} className="py-5">
                        <div className="flex justify-between gap-4 text-lg font-semibold">
                          <p>{item.name}</p>
                          <span className="tabular-nums">₹{item.price * item.qty}</span>
                        </div>
                        {item.details && <p className="mt-1 text-sm leading-relaxed text-ash">{item.details}</p>}
                        <div className="mt-3 flex items-center justify-between">
                          <Stepper name={item.name} qty={item.qty} onChange={(delta) => updateCartQty(item.id, delta)} />
                          <button type="button" onClick={() => updateCartQty(item.id, -item.qty)} aria-label={`Remove ${item.name}`} className="flex h-11 w-11 items-center justify-center transition active:scale-95 text-ash hover:text-zest">
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-white/10 py-6">
                    <div className="grid grid-cols-2 gap-2">
                      {(['Pickup', 'Delivery'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          aria-pressed={orderType === mode}
                          onClick={() => setOrderType(mode)}
                          className={`rounded-xl border border-white/20 py-3 transition active:scale-95 font-semibold ${orderType === mode ? 'border-zest bg-zest/10 text-zest' : 'hover:border-white/40'}`}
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
                        className="mt-2 h-12 w-full rounded-xl border border-white/20 bg-white/[0.03] px-4 text-base"
                      />
                    </label>
                  </div>
                </div>
                <div className="border-t border-white/10 px-6 py-5">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-2xl font-semibold tabular-nums">₹{cartSummary.subtotal}</p>
                    <button type="button" onClick={handleCopyOrder} className="min-h-11 text-sm transition active:scale-95 font-medium text-ash hover:text-ivory">
                      {copiedOrder ? 'Copied' : 'Copy order'}
                    </button>
                  </div>
                  <button type="button" onClick={handleWhatsAppCheckout} className="w-full rounded-xl bg-zest transition active:scale-95 py-4 text-lg font-semibold text-black hover:bg-sun">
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

interface MenuCardProps {
  item: MenuItem;
  qty: number;
  onAdd: () => void;
  onChange: (delta: number) => void;
  size: 'lead' | 'wide' | 'regular';
  className: string;
}

function MenuCard({ item, qty, onAdd, onChange, size, className }: MenuCardProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-crust transition duration-500 hover:border-zest/50 hover:shadow-[0_0_45px_-8px_rgba(185,226,96,0.35)] lg:h-auto ${className}`}
    >
      <Image
        src={item.image}
        alt=""
        fill
        sizes={size === 'regular' ? '(min-width: 1024px) 480px, (min-width: 640px) 50vw, 92vw' : '(min-width: 1024px) 720px, 100vw'}
        className="object-cover brightness-[0.75] transition duration-700 ease-out group-hover:scale-105 group-hover:brightness-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050706] via-[#050706]/75 via-45% to-transparent to-85%" />
      <span
        role="img"
        aria-label={item.isVeg ? 'Vegetarian' : 'Contains egg or chicken'}
        className={`absolute left-4 top-4 flex h-5 w-5 items-center justify-center rounded border-2 bg-white ${item.isVeg ? 'border-emerald-700' : 'border-rose-700'}`}
      >
        <span className={`h-2 w-2 rounded-full ${item.isVeg ? 'bg-emerald-700' : 'bg-rose-700'}`} />
      </span>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className={`font-display font-semibold leading-[1.08] ${size === 'lead' ? 'text-4xl lg:text-5xl' : 'text-2xl'}`}>{item.name}</h3>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <span className="rounded-lg border border-white/15 bg-black/50 px-2.5 py-1">{item.protein}g protein</span>
          <span className="rounded-lg border border-white/15 bg-black/50 px-2.5 py-1">{item.calories} kcal</span>
        </div>
        {/* Ingredients slide open on hover; always visible on touch */}
        <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-focus-within:grid-rows-[1fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr]">
          <p className="overflow-hidden text-sm leading-relaxed text-ivory/85">
            <span className="block pt-3">{size === 'regular' ? item.ingredients.join(', ') : item.description}</span>
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-2xl font-bold tabular-nums">₹{item.price}</span>
          {qty === 0 ? (
            <button
              type="button"
              onClick={onAdd}
              aria-label={`Add ${item.name} to order`}
              className="min-h-11 rounded-xl bg-zest px-6 font-bold text-black transition hover:bg-sun active:scale-95"
            >
              Add
            </button>
          ) : (
            <Stepper name={item.name} qty={qty} onChange={onChange} />
          )}
        </div>
      </div>
    </article>
  );
}

function Stepper({ name, qty, onChange }: { name: string; qty: number; onChange: (delta: number) => void }) {
  return (
    <div className="flex h-11 items-center rounded-xl border border-zest bg-[#0d1410] text-zest">
      <button type="button" onClick={() => onChange(-1)} aria-label={`Decrease quantity of ${name}`} className="flex h-11 w-11 items-center justify-center transition hover:text-sun active:scale-95">
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-6 text-center font-bold tabular-nums text-ivory">{qty}</span>
      <button type="button" onClick={() => onChange(1)} aria-label={`Increase quantity of ${name}`} className="flex h-11 w-11 items-center justify-center transition hover:text-sun active:scale-95">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

/** Stylised, not to scale: only Fatehabad Road is named because the full address isn't public yet. */
function MapPreview() {
  return (
    <svg
      viewBox="0 0 640 480"
      role="img"
      aria-label="Stylised map with Healthy Break marked on Fatehabad Road, Agra"
      className="h-auto w-full rounded-3xl border border-white/10 bg-[#0a100c]"
    >
      <g fill="none" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="7">
        <path d="M-10 90 L210 60 L420 -10 M-10 210 L160 190 L330 60 L380 -10 M90 490 L160 190 L130 -10 M250 490 L270 330 L210 60 M430 490 L400 270 L330 60 M560 490 L520 200 L540 -10 M-10 430 L250 420 L430 440 L650 400 M400 130 L650 90" />
      </g>
      <path d="M-10 390 C120 350 200 345 290 300 S480 190 650 170" fill="none" stroke="#b9e260" strokeOpacity="0.14" strokeWidth="26" />
      <path id="fatehabad-road" d="M-10 390 C120 350 200 345 290 300 S480 190 650 170" fill="none" stroke="#b9e260" strokeWidth="3" />
      <text fill="#f6f9ec" fontSize="19" fontWeight="600" dy="-20">
        <textPath href="#fatehabad-road" startOffset="62%">
          Fatehabad Road
        </textPath>
      </text>
      <circle cx="290" cy="300" r="54" fill="#b9e260" fillOpacity="0.12" />
      <path d="M290 300 C268 268 258 254 258 236 A32 32 0 1 1 322 236 C322 254 312 268 290 300Z" fill="#b9e260" />
      <circle cx="290" cy="236" r="12" fill="#0a100c" />
      <text x="290" y="386" textAnchor="middle" fill="#b9e260" fontSize="24" fontWeight="700">
        Healthy Break
      </text>
    </svg>
  );
}
