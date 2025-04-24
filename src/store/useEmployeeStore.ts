// import { create } from 'zustand';
// import { createJSONStorage, persist, StateStorage } from 'zustand/middleware';

// interface MenuState {
//     activeAccordionId: number | null;
//     setActiveAccordionId: (id: number) => void;
//   clearActiveAccordionId: () => void;
// }

// // Custom session storage implementation
// const sessionStorage: StateStorage = {
//   getItem: (name: string) => {
//     if (typeof window !== 'undefined') {
//       return sessionStorage.getItem(name);
//     }
//     return null;
//   },
//   setItem: (name: string, value: string) => {
//     if (typeof window !== 'undefined') {
//       sessionStorage.setItem(name, value);
//     }
//   },
//   removeItem: (name: string) => {
//     if (typeof window !== 'undefined') {
//       sessionStorage.removeItem(name);
//     }
//   },
// };

// export const useEmployeeAccordionIdStore = create<MenuState>()(
//   persist(
//     (set) => ({
//         activeAccordionId: null,
//         setActiveAccordionId: (id: number) => set({ activeAccordionId: id }),
//         clearActiveAccordionId: () => set({ activeAccordionId: null }),
//     }),
//     {
//       name: 'active-menu-storage', // unique key for sessionStorage
//       storage: createJSONStorage(() => sessionStorage), 
//     }
//   )
// );

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AccordionState {
    activeAccordionId: number | null;
    setActiveAccordionId: (id: number) => void;
  clearActiveAccordionId: () => void;
}

export const useEmployeeAccordionIdStore = create<AccordionState>()(
  persist(
    (set) => ({
        activeAccordionId: null,
                setActiveAccordionId: (id: number) => set({ activeAccordionId: id }),
                clearActiveAccordionId: () => set({ activeAccordionId: null }),
    }),
    {
      name: "alert-storage", // LocalStorage key
      storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
