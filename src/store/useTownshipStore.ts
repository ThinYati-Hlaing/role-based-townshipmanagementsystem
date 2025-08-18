import { create } from "zustand";
type TownshipState = {
  townshipId: number | null;
  setTownshipId: (id: number | null) => void;
  selectedRegion: string | null;
  setSelectedRegion: (region: string | null) => void;
}; 

export const useTownshipStore = create<TownshipState>((set) => ({
  townshipId: null,
  setTownshipId: (id) => set({ townshipId: id }),
  selectedRegion: null,
  setSelectedRegion: (region) => set({ selectedRegion: region }),
}));
