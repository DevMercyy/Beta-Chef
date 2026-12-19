# Beta Chef 🍲
### Cook Smart. Eat Better. Spend Less.

AI-powered hyper-local cooking and budget meal planning for Nigerian university students.

## Features
- **Budget Meal Planner** — Gemini recommendations grounded in web search for recipes and price listings
- **Ingredient Price Intelligence** — Search-grounded listings for Nigerian ingredients, with source links
- **Community Reporting** — Students submit and verify local market prices
- **Recipe Library** — 50+ Nigerian recipes filtered by budget, equipment and prep time
- **Ingredient Substitution** — AI-powered cheaper alternatives via Gemini Flash
- **Hostel-Friendly Mode** — Recipes filtered by available cooking equipment
- **Admin Moderation** — Review and verify community price submissions

## Tech Stack
- Next.js 15 · React 19 · TypeScript
- Tailwind CSS · shadcn/ui
- Supabase (Auth + PostgreSQL)
- Google Gemini API with Google Search grounding
- Recharts · Lucide React · Zustand

## Setup

### 1. Install dependencies
```bash
cd beta-chef
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env.local` and fill in:
```
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 3. Set up Supabase database
Run `supabase/migrations/001_initial_schema.sql` in your Supabase SQL editor.

### 4. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 5. Deploy to Vercel
```bash
npx vercel --prod
```
Add all environment variables in Vercel dashboard.

## Demo Journey
1. Visit `/meal-planner?demo=true`
2. Budget is pre-set to ₦1,500 · Location: Ibadan
3. Add "Rice" and "Vegetable Oil" as existing ingredients
4. Click **Find What I Can Cook**
5. Gemini Flash returns 3 meal recommendations with cost breakdowns
6. Select a meal to see full recipe and cooking steps
7. Visit `/ingredients` to browse market prices
8. Visit `/community` to report a market price

## Pages
| Route | Description |
|---|---|
| `/` | Landing page |
| `/dashboard` | Personalised home with budget slider |
| `/meal-planner` | AI budget meal planner |
| `/recipes` | Recipe library with filters |
| `/recipes/[slug]` | Full recipe with cooking steps |
| `/ingredients` | Ingredient price browser |
| `/ingredients/[slug]` | Individual ingredient with substitutions |
| `/community` | Community price reporting |
| `/profile` | User profile and preferences |
| `/admin` | Moderation dashboard |
| `/login` | Authentication |
| `/register` | Registration |

## API Routes
| Endpoint | Method | Description |
|---|---|---|
| `/api/meal-planner` | POST | Generate web-grounded meal recommendations with source links |
| `/api/ingredients` | POST | Search public web listings for ingredient prices |
| `/api/recipes` | GET/POST | Recipe data and web-grounded recipe generation |
| `/api/gemini` | POST | Direct Gemini chat interface |
| `/api/substitutions` | POST | Find cheaper ingredient alternatives |
| `/api/price-submissions` | POST | Submit community price report |

## Environment Variables
See `.env.example` for all required variables. Never commit `.env.local`.

## Notes
- All demo prices are illustrative estimates labelled clearly
- Search-grounded prices are unverified listings, not a live Glovo feed; confirm price and stock on the linked merchant page
- Gemini API key must be valid and have Google Search grounding access enabled for web-grounded features
- Supabase auth and database are optional for browsing — required for saving and community features
