import { DISHES, type Dish, type Category } from './menu';

export interface QuizOption {
  id: string;
  label: string;
  emoji: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  subtext?: string;
  options: QuizOption[];
}

export interface QuizAnswers {
  occasion: string;
  diet: string;
  flavour: string;
  wine: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'occasion',
    question: 'What brings you in?',
    subtext: 'We’ll tailor suggestions to the occasion',
    options: [
      { id: 'celebration', label: 'A celebration', emoji: '✦' },
      { id: 'date', label: 'An intimate dinner', emoji: '♡' },
      { id: 'business', label: 'A business dinner', emoji: '◇' },
      { id: 'curious', label: 'Just exploring', emoji: '○' },
    ],
  },
  {
    id: 'diet',
    question: 'Any dietary notes?',
    options: [
      { id: 'none', label: 'No restrictions', emoji: '—' },
      { id: 'vegetarian', label: 'Vegetarian', emoji: '❀' },
      { id: 'vegan', label: 'Plant-based', emoji: '🌿' },
      { id: 'pescatarian', label: 'Pescatarian', emoji: '◌' },
    ],
  },
  {
    id: 'flavour',
    question: 'What flavours do you prefer?',
    options: [
      { id: 'bright', label: 'Bright & citrus', emoji: '◆' },
      { id: 'rich', label: 'Rich & savoury', emoji: '●' },
      { id: 'comfort', label: 'Comforting', emoji: '◐' },
      { id: 'signature', label: "Chef's signatures", emoji: '★' },
    ],
  },
  {
    id: 'wine',
    question: 'Wine pairing?',
    options: [
      { id: 'yes', label: 'Yes, pair with wine', emoji: '🍷' },
      { id: 'maybe', label: 'A glass or two', emoji: '✧' },
      { id: 'no', label: 'No wine tonight', emoji: '○' },
    ],
  },
];

const DIET_EXCLUDE: Record<string, string[]> = {
  none: [],
  vegetarian: ['lamb', 'poultry', 'foie'],
  vegan: ['lamb', 'poultry', 'seafood', 'rich', 'foie', 'chocolate'],
  pescatarian: ['lamb', 'poultry'],
};

const FLAVOUR_TAGS: Record<string, string[]> = {
  bright: ['bright', 'citrus', 'raw', 'vegetable'],
  rich: ['rich', 'signature', 'lamb', 'chocolate'],
  comfort: ['comfort', 'vegetarian-option'],
  signature: ['signature', 'occasion', 'tasting'],
};

const OCCASION_BOOST: Record<string, string[]> = {
  celebration: ['tasting', 'signature', 'occasion'],
  date: ['signature', 'seafood', 'dessert'],
  business: ['refined', 'seafood'],
  curious: ['starter', 'seasonal'],
};

export function scoreDishes(answers: QuizAnswers): Dish[] {
  const excludeTags = DIET_EXCLUDE[answers.diet] ?? [];
  const flavour = FLAVOUR_TAGS[answers.flavour] ?? [];
  const occasion = OCCASION_BOOST[answers.occasion] ?? [];

  const scored = DISHES.map((d) => {
    if (answers.diet === 'vegan' && d.badge !== 'vegan' && !d.tags.includes('vegan')) {
      if (d.category !== 'Tasting') return { dish: d, score: -99 };
    }
    if (excludeTags.some((t) => d.tags.includes(t))) {
      return { dish: d, score: -50 };
    }

    let score = 0;
    score += d.tags.filter((t) => flavour.includes(t)).length * 3;
    score += d.tags.filter((t) => occasion.includes(t)).length * 2;
    if (d.isFeatured) score += 1;
    if (d.badge === 'signature') score += 1;
    if (answers.wine === 'yes' && d.notes.toLowerCase().includes('pairing')) score += 2;
    if (answers.diet === 'vegetarian' && (d.tags.includes('vegetarian') || d.badge === 'vegan')) {
      score += 3;
    }
    return { dish: d, score };
  })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ dish }) => dish);

  return scored.slice(0, 4);
}

export const CATEGORY_FOR_QUIZ: Category[] = ['Starters', 'Mains', 'Desserts', 'Tasting'];
