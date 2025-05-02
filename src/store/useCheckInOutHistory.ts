 import {create} from 'zustand';
 type CheckInOutHistoryState = {
     modalOpen: boolean;
     data: any;
     setModalToggle: (open: boolean) => void;
     setModalData: (data: any) => void;
 }
 
 export const useCheckInOutHistoryModal = create<CheckInOutHistoryState>((set) => ({
     modalOpen:false,
     data: null,
     setModalToggle: (open:boolean) => set({ modalOpen: !open }),
     setModalData: (data: any) => set({ data }),
 }))

 