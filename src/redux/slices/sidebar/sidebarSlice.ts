// sidebarSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: boolean = true; // Direct boolean state

const sidebarSlice = createSlice({
  name: 'sidebar',
  initialState,
  reducers: {
    setState: (state, action: PayloadAction<boolean>) => {
            console.log(state);
      return action.payload; // Directly assign the new boolean value
    },
    toggleState: (state) => {
      return !state; // Toggle the boolean value 
    },
  },
});   

export const { setState, toggleState } = sidebarSlice.actions;

export default sidebarSlice;
