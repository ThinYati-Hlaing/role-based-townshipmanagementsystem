// src/store/useTownshipStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface TownshipState {
  id: number | string | null;
  address: string;
  state: string;
  setTownship: (township: {
    id: number | string;
    address: string;
    state: string;
  }) => void;
  clearTownship: () => void;
}

export const townshipStore = create<TownshipState>()(
  persist(
    (set) => ({
      id: null,
      address: "",
      state: "",
      setTownship: (township) =>
        set({
          id: township.id,
          address: township.address,
          state: township.state,
        }),
      clearTownship: () =>
        set({
          id: null,
          address: "",
          state: "",
        }),
    }),
    {
      name: "township-storage", // localStorage key
    },
  ),
);
