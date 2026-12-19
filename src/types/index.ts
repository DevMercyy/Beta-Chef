// ============================================================
// Beta Chef – Shared TypeScript Types
// ============================================================

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

// ─── Location ───────────────────────────────────────────────
export interface Location {
  id: string;
  city: string;
  state: string;
  country: string;
  slug: string;
  is_active: boolean;
}

// ─── Ingredient ─────────────────────────────────────────────
export type IngredientCategory =
  | "grains"
  | "vegetables"
  | "fruits"
  | "meat"
  | "fish"
  | "dairy"
  | "cooking_oils"
  | "spices"
  | "legumes"
  | "tubers"
  | "other";

export interface Ingredient {
  id: string;
  name: string;
  slug: string;
  category: IngredientCategory;
  description?: string;
  image_url?: string;
  common_units: string[];
  is_active: boolean;
  created_at: string;
}

// ─── Price ──────────────────────────────────────────────────
export type SourceType =
  | "online_retail"
  | "delivery_platform"
  | "physical_market"
  | "community_report"
  | "verified_vendor"
  | "estimated";

export type VerificationStatus =
  | "unverified"
  | "pending"
  | "verified"
  | "rejected"
  | "outdated";

export interface IngredientPrice {
  id: string;
  ingredient_id: string;
  ingredient?: Ingredient;
  price: number;
  currency: string;
  quantity: number;
  unit: string;
  vendor?: string;
  market?: string;
  location_id: string;
  location?: Location;
  source_type: SourceType;
  source_url?: string;
  retrieved_at: string;
  verification_status: VerificationStatus;
  submitted_by?: string;
  confirmed_count: number;
  created_at: string;
  updated_at: string;
}

// Normalised price (per 1 kg or 1 unit standard)
export interface NormalisedPrice extends IngredientPrice {
  price_per_kg?: number;
  normalised_unit: string;
}

// ─── Recipe ─────────────────────────────────────────────────
export type DifficultyLevel = "easy" | "medium" | "hard";
export type MealCategory =
  | "breakfast"
  | "lunch"
  | "dinner"
  | "snack"
  | "one_pot"
  | "hostel_friendly"
  | "high_protein"
  | "quick_meal";

export interface RecipeIngredient {
  ingredient_id?: string;
  ingredient_name: string;
  quantity: number;
  unit: string;
  is_optional: boolean;
  substitutes?: string[];
  estimated_cost?: number;
}

export interface CookingStep {
  step_number: number;
  instruction: string;
  duration_minutes?: number;
  tip?: string;
}

export interface Recipe {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url?: string;
  category: MealCategory;
  cuisine: string;
  difficulty: DifficultyLevel;
  prep_time_minutes: number;
  cook_time_minutes: number;
  servings: number;
  estimated_cost_ngn: number;
  ingredients: RecipeIngredient[];
  steps: CookingStep[];
  tags: string[];
  equipment_needed: string[];
  is_hostel_friendly: boolean;
  is_ai_generated: boolean;
  source?: string;
  created_at: string;
  updated_at: string;
}

// ─── Meal Plan / Budget Planner ─────────────────────────────
export interface MealPlanRequest {
  budget_ngn: number;
  location_id: string;
  servings: number;
  available_ingredients: string[];
  preferred_category?: MealCategory;
  equipment: string[];
  dietary_preferences: string[];
  prep_time_max_minutes?: number;
}

export interface MealRecommendation {
  recipe: Recipe;
  estimated_total_cost: number;
  cost_per_serving: number;
  missing_ingredients: RecipeIngredient[];
  available_ingredients: string[];
  missing_ingredient_costs: { name: string; cost: number; unit: string }[];
  remaining_budget: number;
  price_data_complete: boolean;
  confidence: "high" | "medium" | "low";
  notes?: string;
}

// ─── Substitution ───────────────────────────────────────────
export interface Substitution {
  original_ingredient: string;
  original_price?: number;
  substitute_ingredient: string;
  substitute_price?: number;
  estimated_savings?: number;
  taste_impact: "minimal" | "moderate" | "significant";
  texture_impact: "minimal" | "moderate" | "significant";
  cooking_adjustment?: string;
  confidence: "high" | "medium" | "low";
}

// ─── Community Price Submission ─────────────────────────────
export interface PriceSubmission {
  id: string;
  ingredient_id: string;
  ingredient?: Ingredient;
  price: number;
  currency: string;
  quantity: number;
  unit: string;
  vendor?: string;
  market_name?: string;
  location_id: string;
  location?: Location;
  image_url?: string;
  submitted_by: string;
  submission_status: "pending" | "approved" | "rejected";
  rejection_reason?: string;
  confirmed_by_count: number;
  created_at: string;
}

// ─── User ────────────────────────────────────────────────────
export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  preferred_location_id?: string;
  preferred_location?: Location;
  default_budget_ngn?: number;
  dietary_preferences: string[];
  equipment: string[];
  contribution_count: number;
  reputation_score: number;
  created_at: string;
}

// ─── UI State Types ──────────────────────────────────────────
export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  status: "success" | "error";
}

// Freshness label
export type FreshnessLabel =
  | "recently_retrieved"
  | "community_reported"
  | "verified"
  | "estimated"
  | "outdated"
  | "unavailable";

export function getFreshnessLabel(price: IngredientPrice): FreshnessLabel {
  if (price.verification_status === "verified") return "verified";
  if (price.source_type === "community_report") return "community_reported";
  if (price.source_type === "estimated") return "estimated";
  const hours = (Date.now() - new Date(price.retrieved_at).getTime()) / 3600000;
  if (hours > 72) return "outdated";
  return "recently_retrieved";
}
