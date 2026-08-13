# LUMIÈRE — LocalGovy restaurant template

Expo restaurant template derived from the LocalGovy core feature set. Same rebrand playbook as the dispensary templates (`theme.ts`, `brand.json`, hardcoded `data/`, screenshot mode), with restaurant-shaped flows: menu ordering, table reservations, and Lumière Society loyalty.

## Live demo

**https://localgovy.github.io/lumiere/**

Public web / screenshot demos skip Google auth. Rebuild Pages with `bash scripts/export-web.sh`, then commit `docs/`.

## Run

```bash
npm install
npx expo start
```

Set `EXPO_PUBLIC_*` env vars (Supabase, Google OAuth, Groq) before production builds. Copy `supabase/schema.sql` into a fresh project per client.

## Mandatory features

Splash · Google/Supabase auth · Home / Menu / Reserve / Account · header cart · dish detail · favourites · AI concierge · loyalty · promos · order-ahead checkout (HST + 20% gratuity) · table reservations · private dining (Chef’s Counter, The Salon, RSVP nights)

## Branding

`brand.json` holds name, promos, loyalty naming, and storage keys. Bundle IDs use `com.localgovy.lumiere` placeholders — replace before App Store submit.

Public web / screenshot demos skip Google auth when `EXPO_PUBLIC_SCREENSHOT_MODE=1` or `Platform.OS === 'web'`.
