import {create} from 'zustand';
type TownshipState = {
    checkInOuttownshipId: number | null;
    setCheckInOutTownshipId: (id:number) => void;
}

export const useTownshipStore  = create<TownshipState>((set) => ({
    checkInOuttownshipId:null,
    setCheckInOutTownshipId: (id) => set({ checkInOuttownshipId: id }),
}))