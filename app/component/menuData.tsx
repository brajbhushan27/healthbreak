export interface MenuItem {
  id: string;
  name: string;
  price?: number;
  regPrice?: number;
  lrgPrice?: number;
  cat: 'SANDWICHES' | 'JUICES' | 'SHAKES' | 'BEVERAGES';
  type: 'Veg' | 'Non-Veg' | 'Cold-Pressed' | 'Crafted' | 'High Protein' | 'Indulgent' | 'Coffee' | 'Sparkling' | 'Brewed';
  desc: string;
}

export interface DipItem {
  name: string;
  price: number;
}

export const MENU_DATA: MenuItem[] = [
  { id: 's1', name: 'Traditional Aalu Toast', price: 70, cat: 'SANDWICHES', type: 'Veg', desc: 'Spiced potato mash, toasted crispy bread & home churned butter' },
  { id: 's2', name: 'Butter & Jam Toast', price: 70, cat: 'SANDWICHES', type: 'Veg', desc: 'Classic comfort toast spread with rich dairy butter and fruit jam' },
  { id: 's3', name: 'Golden Cheese Toast', price: 70, cat: 'SANDWICHES', type: 'Veg', desc: 'Melted cheese crust with herbs toasted to golden brown' },
  { id: 's4', name: 'Sweet Corn Delight Sandwich', price: 80, cat: 'SANDWICHES', type: 'Veg', desc: 'Juicy American sweet corn kernels with creamy dressing' },
  { id: 's5', name: 'Crunchy Peanut Butter Sandwich', price: 90, cat: 'SANDWICHES', type: 'Veg', desc: 'High protein crunchy spread on toasted multigrain bread' },
  { id: 's6', name: 'Bombay Club Sandwich', price: 90, cat: 'SANDWICHES', type: 'Veg', desc: 'Triple layer street style classic with beetroot, cucumber & mint chutney' },
  { id: 's7', name: 'Cheesy Green Sandwich', price: 90, cat: 'SANDWICHES', type: 'Veg', desc: 'Spicy green chutney infused cheese burst toast' },
  { id: 's8', name: 'Garden Fresh Raw Sandwich', price: 120, cat: 'SANDWICHES', type: 'Veg', desc: 'Crisp handpicked veggies with light pepper yogurt dressing' },
  { id: 's9', name: 'Cottage Cheese Sandwich', price: 130, cat: 'SANDWICHES', type: 'Veg', desc: 'Fresh paneer slabs marinated in mild house spices' },
  { id: 's10', name: 'Farm Fresh Egg Sandwich', price: 130, cat: 'SANDWICHES', type: 'Non-Veg', desc: 'Boiled farm eggs tossed with ground black pepper & light mayo' },
  { id: 's11', name: 'Chicken Salami Sandwich', price: 150, cat: 'SANDWICHES', type: 'Non-Veg', desc: 'Smoked chicken salami cuts grilled with herbs and cheese' },
  { id: 's12', name: 'Chicken Salami Raw Sandwich', price: 160, cat: 'SANDWICHES', type: 'Non-Veg', desc: 'Chilled herb-cured salami in fresh soft bread with crisp greens' },
  { id: 's13', name: 'Chicken & Egg Sandwich', price: 170, cat: 'SANDWICHES', type: 'Non-Veg', desc: 'Ultimate protein duo - tender chicken shreds topped with fried egg' },

  { id: 'j1', name: 'Watermelon Cooler', regPrice: 60, lrgPrice: 90, cat: 'JUICES', type: 'Cold-Pressed', desc: '100% natural, refreshing cold-pressed watermelon' },
  { id: 'j2', name: 'Citrus Sweet Lime Juice', regPrice: 60, lrgPrice: 90, cat: 'JUICES', type: 'Cold-Pressed', desc: 'Pure Mosambi extract with zero added sugar' },
  { id: 'j3', name: 'Sunrise Orange Juice', regPrice: 90, lrgPrice: 120, cat: 'JUICES', type: 'Cold-Pressed', desc: 'Freshly pressed Nagpur oranges packed with Vitamin C' },
  { id: 'j4', name: 'Tropical Pineapple Juice', regPrice: 90, lrgPrice: 120, cat: 'JUICES', type: 'Cold-Pressed', desc: 'Sweet and tangy cold-pressed pineapple' },
  { id: 'j5', name: 'Pomegranate Juice', regPrice: 100, lrgPrice: 130, cat: 'JUICES', type: 'Cold-Pressed', desc: 'Antioxidant rich ruby red Anaar press' },

  { id: 'sh1', name: 'Banana Khajoor Shake', regPrice: 60, lrgPrice: 90, cat: 'SHAKES', type: 'Crafted', desc: 'Wholesome ripe bananas blended with Arabian dates' },
  { id: 'sh2', name: 'Milky Mango Shake', regPrice: 60, lrgPrice: 90, cat: 'SHAKES', type: 'Crafted', desc: 'Rich mango pulp churned with chilled dairy milk' },
  { id: 'sh3', name: 'Crunchy Peanut Butter Shake', regPrice: 80, lrgPrice: 110, cat: 'SHAKES', type: 'High Protein', desc: 'Dense peanut butter blitz with toasted nut bits' },
  { id: 'sh4', name: 'Chocolate Peanut Butter Shake', regPrice: 90, lrgPrice: 120, cat: 'SHAKES', type: 'Indulgent', desc: 'Dutch cocoa blend paired with dark peanut butter' },

  { id: 'c1', name: 'Signature Cold Coffee', regPrice: 70, lrgPrice: 100, cat: 'BEVERAGES', type: 'Coffee', desc: 'Creamy house blend espresso frappe' },
  { id: 'c2', name: 'Classic Iced Americano', regPrice: 70, lrgPrice: 100, cat: 'BEVERAGES', type: 'Coffee', desc: 'Double espresso shots poured over iced mountain water' },
  { id: 'c3', name: 'Sparkling Lemon Soda', regPrice: 60, lrgPrice: 90, cat: 'BEVERAGES', type: 'Sparkling', desc: 'Fizzy lemon cooler with rock salt and mint' },
  { id: 'c4', name: 'Peach Blossom Iced Tea', regPrice: 70, lrgPrice: 100, cat: 'BEVERAGES', type: 'Brewed', desc: 'Slow steeped Ceylon black tea infused with peach essence' }
];

export const DIPS_DATA: DipItem[] = [
  { name: 'Green Chutney', price: 12 },
  { name: 'Chili Garlic Chutney', price: 12 },
  { name: 'Creamy Caesar', price: 12 },
  { name: 'Tomato Ketchup', price: 12 },
  { name: 'Cheese Dip', price: 20 },
  { name: 'Extra Cheese Slice', price: 20 }
];