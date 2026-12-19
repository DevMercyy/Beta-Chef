-- Beta Chef Database Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Locations
CREATE TABLE IF NOT EXISTS locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'Nigeria',
  slug TEXT UNIQUE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ingredients
CREATE TABLE IF NOT EXISTS ingredients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('grains','vegetables','fruits','meat','fish','dairy','cooking_oils','spices','legumes','tubers','other')),
  description TEXT,
  image_url TEXT,
  common_units TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ingredient Prices
CREATE TABLE IF NOT EXISTS ingredient_prices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
  price NUMERIC(12,2) NOT NULL CHECK (price > 0),
  currency TEXT NOT NULL DEFAULT 'NGN',
  quantity NUMERIC(10,3) NOT NULL CHECK (quantity > 0),
  unit TEXT NOT NULL,
  vendor TEXT,
  market TEXT,
  location_id UUID REFERENCES locations(id),
  source_type TEXT NOT NULL DEFAULT 'estimated' CHECK (source_type IN ('online_retail','delivery_platform','physical_market','community_report','verified_vendor','estimated')),
  source_url TEXT,
  retrieved_at TIMESTAMPTZ DEFAULT NOW(),
  verification_status TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('unverified','pending','verified','rejected','outdated')),
  submitted_by UUID REFERENCES auth.users(id),
  confirmed_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Price Submissions (community)
CREATE TABLE IF NOT EXISTS price_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_id UUID REFERENCES ingredients(id),
  price NUMERIC(12,2) NOT NULL CHECK (price > 0),
  currency TEXT DEFAULT 'NGN',
  quantity NUMERIC(10,3) NOT NULL CHECK (quantity > 0),
  unit TEXT NOT NULL,
  vendor TEXT,
  market_name TEXT,
  location_id UUID REFERENCES locations(id),
  image_url TEXT,
  submitted_by UUID REFERENCES auth.users(id),
  submission_status TEXT DEFAULT 'pending' CHECK (submission_status IN ('pending','approved','rejected')),
  rejection_reason TEXT,
  confirmed_by_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Recipes
CREATE TABLE IF NOT EXISTS recipes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT,
  category TEXT NOT NULL CHECK (category IN ('breakfast','lunch','dinner','snack','one_pot','hostel_friendly','high_protein','quick_meal')),
  cuisine TEXT DEFAULT 'Nigerian',
  difficulty TEXT CHECK (difficulty IN ('easy','medium','hard')),
  prep_time_minutes INTEGER,
  cook_time_minutes INTEGER,
  servings INTEGER DEFAULT 1,
  estimated_cost_ngn NUMERIC(12,2),
  ingredients JSONB DEFAULT '[]',
  steps JSONB DEFAULT '[]',
  tags TEXT[] DEFAULT '{}',
  equipment_needed TEXT[] DEFAULT '{}',
  is_hostel_friendly BOOLEAN DEFAULT false,
  is_ai_generated BOOLEAN DEFAULT false,
  source TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved Recipes
CREATE TABLE IF NOT EXISTS saved_recipes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, recipe_id)
);

-- User Preferences
CREATE TABLE IF NOT EXISTS user_preferences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  preferred_location_id UUID REFERENCES locations(id),
  default_budget_ngn NUMERIC(12,2) DEFAULT 2000,
  dietary_preferences TEXT[] DEFAULT '{}',
  equipment TEXT[] DEFAULT '{}',
  contribution_count INTEGER DEFAULT 0,
  reputation_score INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI Recommendations Log
CREATE TABLE IF NOT EXISTS ai_recommendations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  request_params JSONB NOT NULL,
  recommendations JSONB NOT NULL,
  model TEXT DEFAULT 'gemini-1.5-flash',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_ingredient_prices_ingredient ON ingredient_prices(ingredient_id);
CREATE INDEX IF NOT EXISTS idx_ingredient_prices_location ON ingredient_prices(location_id);
CREATE INDEX IF NOT EXISTS idx_ingredient_prices_retrieved ON ingredient_prices(retrieved_at DESC);
CREATE INDEX IF NOT EXISTS idx_price_submissions_status ON price_submissions(submission_status);

-- Row Level Security
ALTER TABLE ingredient_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE price_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Public can read ingredient prices" ON ingredient_prices FOR SELECT USING (true);
CREATE POLICY "Users can submit prices" ON price_submissions FOR INSERT WITH CHECK (auth.uid() = submitted_by);
CREATE POLICY "Users can read own submissions" ON price_submissions FOR SELECT USING (auth.uid() = submitted_by);
CREATE POLICY "Users can manage own saved recipes" ON saved_recipes FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own preferences" ON user_preferences FOR ALL USING (auth.uid() = user_id);

-- Seed Locations
INSERT INTO locations (city, state, slug) VALUES
  ('Ibadan', 'Oyo', 'ibadan'),
  ('Lagos', 'Lagos', 'lagos'),
  ('Abeokuta', 'Ogun', 'abeokuta'),
  ('Ile-Ife', 'Osun', 'ile-ife'),
  ('Akure', 'Ondo', 'akure')
ON CONFLICT (slug) DO NOTHING;

-- Seed Ingredients
INSERT INTO ingredients (name, slug, category, common_units) VALUES
  ('Rice (Local)', 'rice', 'grains', ARRAY['cup','kg','bag']),
  ('Tomatoes', 'tomatoes', 'vegetables', ARRAY['piece','basket','paint']),
  ('Onion', 'onion', 'vegetables', ARRAY['piece','basket','kg']),
  ('Vegetable Oil', 'vegetable-oil', 'cooking_oils', ARRAY['litre','bottle (1L)','bottle (5L)']),
  ('Palm Oil', 'palm-oil', 'cooking_oils', ARRAY['litre','bottle (1L)']),
  ('Honey Beans', 'honey-beans', 'legumes', ARRAY['cup','kg','paint']),
  ('Plantain', 'plantain', 'fruits', ARRAY['finger','bunch','kg']),
  ('Yam', 'yam', 'tubers', ARRAY['tuber','slice','kg']),
  ('Egg', 'egg', 'dairy', ARRAY['piece','crate']),
  ('Indomie Noodles', 'indomie', 'grains', ARRAY['pack','carton']),
  ('Seasoning Cube', 'seasoning-cube', 'spices', ARRAY['cube','sachet']),
  ('Sardine (canned)', 'sardine', 'fish', ARRAY['tin','piece']),
  ('Spaghetti', 'spaghetti', 'grains', ARRAY['pack (500g)','kg']),
  ('Crayfish', 'crayfish', 'fish', ARRAY['sachet','cup','kg']),
  ('Dry Pepper', 'dry-pepper', 'spices', ARRAY['sachet','cup'])
ON CONFLICT (slug) DO NOTHING;
