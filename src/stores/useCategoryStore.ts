import { create } from "zustand";

interface CategoryStore {
  category: number;
  setCategory: (category: number) => void;
}

export const useCategoryStore = create<CategoryStore>((set) => ({
  category: 10,
  setCategory: (category) => set({ category }),
}));
