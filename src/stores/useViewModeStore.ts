import { create } from "zustand";

interface ViewModeStore {
  viewMode: "list" | "map";
  setViewMode: (viewMode: "list" | "map") => void;
}

export const useViewModeStore = create<ViewModeStore>((set) => ({
  viewMode: "list",
  setViewMode: (viewMode: "list" | "map") => set({ viewMode }),
}));
