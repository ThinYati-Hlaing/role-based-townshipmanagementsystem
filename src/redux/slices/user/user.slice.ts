import { createSlice } from "@reduxjs/toolkit";
import { authApi } from "../../../services/endpoints/auth.api";

// Define the shape of the initial state
interface UserState {
  role: {
    id: number;
    name: string;
  };
}

const initialState: UserState = {
  role: {
    id: 0,
    name: "",
  },
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    removeUserInfo: (state) => {
      state.role.id = 0;
      state.role.name = "";
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      authApi.endpoints.getProfile.matchFulfilled,
      (state, action) => {
        if (action.payload) {
          //   console.log(action.payload, "action.payload");
          state.role.id = action.payload.user_role.id;
          state.role.name = action.payload.user_role.name;
        }
      }
    );
  },
});

export const { removeUserInfo } = userSlice.actions;

export default userSlice.reducer;
