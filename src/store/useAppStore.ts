import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  selectedLocation: string;
  budget: number;
  savedRecipes: string[];
  recentSearches: string[];
  setLocation: (loc: string) => void;
  setBudget: (b: number) => void;
  toggleSavedRecipe: (id: string) => void;
  addRecentSearch: (s: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      selectedLocation: "loc-ibadan",
      budget: 1500,
      savedRecipes: [],
      recentSearches: [],
      setLocation: (loc) => set({ selectedLocation: loc }),
      setBudget: (b) => set({ budget: b }),
      toggleSavedRecipe: (id) => {
        const current = get().savedRecipes;
        set({ savedRecipes: current.includes(id) ? current.filter(r => r !== id) : [...current, id] });
      },
      addRecentSearch: (s) => {
        const current = get().recentSearches.filter(r => r !== s);
        set({ recentSearches: [s, ...current].slice(0, 5) });
      },
    }),
    { name: "beta-chef-storage" }
  )
);
