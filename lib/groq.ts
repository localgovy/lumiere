import type { Dish } from '../data/menu';
import type { QuizAnswers } from '../data/aiQuiz';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.1-8b-instant';

function summariseAnswers(answers: QuizAnswers): string {
  const occasionMap: Record<string, string> = {
    celebration: 'is celebrating a special occasion',
    date: 'is dining for an intimate evening',
    business: 'is hosting a business table',
    curious: 'is exploring the kitchen for the first time',
  };
  const dietMap: Record<string, string> = {
    none: 'has no dietary restrictions',
    vegetarian: 'eats vegetarian',
    vegan: 'eats plant-based',
    pescatarian: 'eats pescatarian',
  };
  const flavourMap: Record<string, string> = {
    bright: 'prefers bright, citrus-led plates',
    rich: 'prefers rich, savoury cooking',
    comfort: 'wants something comforting',
    signature: "wants the chef's signatures",
  };
  const wineMap: Record<string, string> = {
    yes: 'would like a wine pairing',
    maybe: 'may take a glass of wine',
    no: 'prefers no wine tonight',
  };
  return [
    occasionMap[answers.occasion] ?? answers.occasion,
    dietMap[answers.diet] ?? answers.diet,
    flavourMap[answers.flavour] ?? answers.flavour,
    wineMap[answers.wine] ?? answers.wine,
  ].join(', ');
}

function buildPrompt(answers: QuizAnswers, candidates: Dish[]): string {
  const guest = summariseAnswers(answers);
  const list = candidates
    .map(
      (d, i) =>
        `${i + 1}. ${d.name} (${d.category}, $${d.price.toFixed(0)}) — ${d.description}`,
    )
    .join('\n');

  return `You are the concierge at LUMIÈRE, a haute-cuisine restaurant in Toronto. A guest ${guest}. Based on their notes, our system selected these dishes:\n\n${list}\n\nWrite 2–3 warm, refined sentences recommending these dishes. Mention 1–2 dishes by name. Only refer to dishes in this list. Keep it short and elegant — never casual slang.`;
}

export async function getRecommendationBlurb(
  answers: QuizAnswers,
  candidates: Dish[],
): Promise<string | null> {
  const apiKey = process.env.EXPO_PUBLIC_GROQ_API_KEY;
  if (!apiKey || candidates.length === 0) return null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const res = await fetch(GROQ_API_URL, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: 'system',
            content:
              'You are the concierge at LUMIÈRE, a refined Toronto restaurant. Keep recommendations brief (2–3 sentences). Only describe dishes explicitly provided to you.',
          },
          { role: 'user', content: buildPrompt(answers, candidates) },
        ],
        max_tokens: 160,
        temperature: 0.65,
      }),
    });

    clearTimeout(timeout);
    if (!res.ok) return null;

    const json = await res.json();
    const text: string | undefined = json?.choices?.[0]?.message?.content;
    return text?.trim() ?? null;
  } catch {
    return null;
  }
}
