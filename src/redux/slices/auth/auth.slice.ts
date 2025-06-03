import { createSlice } from "@reduxjs/toolkit";
import { authApi } from "../../../services/endpoints/auth.api";
import { encryptToken } from "../../../utils/crypto";

// Define the shape of the initial state
interface AuthState {
  accessToken: string | null;
  refreshToken?: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    systemLogout: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      // localStorage.removeItem("user");
    },
  },
  
  extraReducers: (builder) => {
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state, action) => {
        if (action.payload) {
          // console.log(action.payload, "action.payload");
          state.accessToken = encryptToken(
            action.payload.access_token[0].token
          );
          state.refreshToken = encryptToken(action.payload.refreshToken);
          state.isAuthenticated = !!action.payload.access_token[0].token;
        }
      }
    );
    builder.addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
    });
    builder.addMatcher(authApi.endpoints.changePassword.matchFulfilled, (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
    });

  },
});

export const { systemLogout } = authSlice.actions;

export default authSlice.reducer;
