import {create} from 'zustand';
type TownshipState = {
    checkInOuttownshipId: number | null;
    setCheckInOutTownshipId: (id:number) => void;
    selectedRegion: string | null;
    setSelectedRegion: (region: string | null) => void;

}

export const useTownshipStore  = create<TownshipState>((set) => ({
    checkInOuttownshipId:null,
    setCheckInOutTownshipId: (id) => set({ checkInOuttownshipId: id }),
    selectedRegion: null,
    setSelectedRegion: (region) => set({ selectedRegion: region }),

}))