import type { ImageSourcePropType } from 'react-native';

export type Category = 'Starters' | 'Mains' | 'Desserts' | 'Tasting';
export type Badge = 'hot' | 'vegan' | 'signature';

export interface Dish {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  notes: string;
  image: ImageSourcePropType;
  badge?: Badge;
  isFeatured: boolean;
  tags: string[];
}

export const CATEGORIES: Category[] = ['Starters', 'Mains', 'Desserts', 'Tasting'];

export const DISHES: Dish[] = [
  {
    id: 'tasting-spring',
    name: "L'Éveil du Printemps",
    category: 'Tasting',
    price: 185,
    description:
      'A meticulously curated seven-course journey celebrating the vibrant renewal of seasonal ingredients.',
    notes: 'Wine pairing available · vegetarian upon request',
    image: require('../assets/dishes/hero.jpg'),
    badge: 'signature',
    isFeatured: true,
    tags: ['tasting', 'seasonal', 'signature', 'occasion'],
  },
  {
    id: 'scallop-crudo',
    name: 'Scallop Crudo',
    category: 'Starters',
    price: 28,
    description:
      'Thinly sliced Hokkaido scallops bathed in a vibrant chili-infused citrus ponzu, adorned with delicate micro-cilantro and smoked sea salt crystals.',
    notes: 'Yuzu kosho, finger lime, white soy',
    image: require('../assets/dishes/scallop-crudo.jpg'),
    badge: 'hot',
    isFeatured: true,
    tags: ['seafood', 'raw', 'bright', 'starter'],
  },
  {
    id: 'heirloom-tartare',
    name: 'Heirloom Tartare',
    category: 'Starters',
    price: 22,
    description:
      'Confit heirloom tomatoes, whipped cashew ricotta, basil fluid gel.',
    notes: 'Plant-based · basil oil, smoked salt',
    image: require('../assets/dishes/heirloom.jpg'),
    badge: 'vegan',
    isFeatured: false,
    tags: ['vegan', 'vegetable', 'bright', 'starter'],
  },
  {
    id: 'veloute',
    name: 'Velouté',
    category: 'Starters',
    price: 24,
    description: 'White asparagus, truffle oil.',
    notes: 'Finished tableside with brown butter',
    image: require('../assets/dishes/veloute.jpg'),
    isFeatured: true,
    tags: ['vegetarian', 'seasonal', 'starter', 'comfort'],
  },
  {
    id: 'foie',
    name: 'Foie Gras Torchon',
    category: 'Starters',
    price: 34,
    description:
      'Silken torchon, fig compote, toasted brioche crumbs, and a single edible blossom.',
    notes: 'Sauternes pairing recommended',
    image: require('../assets/dishes/foie.jpg'),
    badge: 'signature',
    isFeatured: false,
    tags: ['rich', 'signature', 'starter', 'occasion'],
  },
  {
    id: 'canard',
    name: "Canard à l'Orange",
    category: 'Mains',
    price: 48,
    description: 'Dry-aged duck breast, charred endive, blood orange gastrique.',
    notes: 'Pinot Noir pairing recommended',
    image: require('../assets/dishes/canard.jpg'),
    badge: 'signature',
    isFeatured: true,
    tags: ['signature', 'poultry', 'rich', 'occasion'],
  },
  {
    id: 'lamb',
    name: 'Agneau aux Mûres',
    category: 'Mains',
    price: 54,
    description:
      'Herb-crusted rack of lamb, blackberry gastrique, roasted salsify, and rosemary jus.',
    notes: 'Served blush · Syrah pairing',
    image: require('../assets/dishes/lamb.jpg'),
    badge: 'signature',
    isFeatured: true,
    tags: ['lamb', 'rich', 'signature', 'occasion'],
  },
  {
    id: 'halibut',
    name: 'Flétan de la Côte',
    category: 'Mains',
    price: 46,
    description:
      'Pan-seared Pacific halibut, celadon pea purée, lemon oil, and Ossetra caviar.',
    notes: 'Chablis pairing recommended',
    image: require('../assets/dishes/halibut.jpg'),
    isFeatured: false,
    tags: ['seafood', 'bright', 'refined'],
  },
  {
    id: 'risotto',
    name: 'Risotto au Safran',
    category: 'Mains',
    price: 38,
    description:
      'Carnaroli rice, saffron, seared diver scallop, chive oil, and gold leaf.',
    notes: 'Vegetarian without scallop upon request',
    image: require('../assets/dishes/risotto.jpg'),
    isFeatured: false,
    tags: ['seafood', 'comfort', 'vegetarian-option'],
  },
  {
    id: 'cacao',
    name: 'Cacao 70%',
    category: 'Desserts',
    price: 18,
    description: 'Hazelnut, sea salt, gold.',
    notes: 'Espresso pairing',
    image: require('../assets/dishes/cacao.jpg'),
    isFeatured: true,
    tags: ['chocolate', 'dessert', 'signature'],
  },
  {
    id: 'white-chocolate',
    name: 'White Chocolate Sphere',
    category: 'Desserts',
    price: 32,
    description: 'Morello cherry, madagascar vanilla.',
    notes: 'Tableside caramel smoke',
    image: require('../assets/dishes/white-chocolate.jpg'),
    badge: 'signature',
    isFeatured: true,
    tags: ['dessert', 'signature', 'occasion'],
  },
  {
    id: 'lemon-tart',
    name: 'Tarte au Citron',
    category: 'Desserts',
    price: 16,
    description: 'Brûléed yuzu tart, candied peel, crème fraîche quenelle.',
    notes: 'Bright close to the meal',
    image: require('../assets/dishes/lemon-tart.jpg'),
    isFeatured: false,
    tags: ['citrus', 'dessert', 'bright'],
  },
  {
    id: 'autumn-tasting',
    name: 'Autumn Tasting Menu',
    category: 'Tasting',
    price: 195,
    description: 'Exclusive preview for Platinum members. Game, squash, and dark chocolate.',
    notes: 'Platinum Society exclusive',
    image: require('../assets/dishes/autumn-dessert.jpg'),
    badge: 'signature',
    isFeatured: true,
    tags: ['tasting', 'seasonal', 'signature', 'occasion'],
  },
  {
    id: 'scallop-seared',
    name: 'Saint-Jacques',
    category: 'Starters',
    price: 30,
    description:
      'Seared diver scallop on pea purée, micro-herbs, and edible gold.',
    notes: 'Beurre blanc, finger lime',
    image: require('../assets/dishes/scallop-plated.jpg'),
    isFeatured: false,
    tags: ['seafood', 'starter', 'refined'],
  },
];

export const FEATURED = DISHES.filter((d) => d.isFeatured);

export function getDish(id: string): Dish | undefined {
  return DISHES.find((d) => d.id === id);
}

export function getDishesByCategory(category: Category | 'All'): Dish[] {
  if (category === 'All') return DISHES;
  return DISHES.filter((d) => d.category === category);
}

export function searchDishes(query: string): Dish[] {
  const q = query.trim().toLowerCase();
  if (!q) return DISHES;
  return DISHES.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.notes.toLowerCase().includes(q) ||
      d.tags.some((t) => t.includes(q)),
  );
}
