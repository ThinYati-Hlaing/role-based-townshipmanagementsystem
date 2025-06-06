/* eslint-disable @typescript-eslint/no-explicit-any */
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
// import persistReducer from "redux-persist/es/persistReducer";
import { persistReducer, persistStore } from "redux-persist";
import { combineReducers } from "redux";
// import persistStore from "redux-persist/es/persistStore";
// import { FLUSH, PAUSE, PURGE, REGISTER, REHYDRATE } from "redux-persist";
// import { PERSIST } from "redux-persist";
import authReducer from "./slices/auth/auth.slice";
import userReducer from "./slices/user/user.slice";
import errorReducer from "./slices/global/error.slice";
import { baseApi } from "../api/baseApi";
import { persistConfig } from "./persist";
import sidebarSlice from "../redux/slices/sidebar/sidebarSlice";
import chatReducer from "./slices/chatSlice";
// Step 2.1: Create an object to hold the reducers
const reducers = {
  auth: authReducer,
  user: userReducer,
  error: errorReducer,
  sidebar: sidebarSlice?.reducer,
  chat: chatReducer,
  [baseApi.reducerPath]: baseApi.reducer,
};

// Create the persisted reducer
const persistedReducer = persistReducer(
  persistConfig,
  combineReducers(reducers),
);

// error handle
const rtkQueryErrorLogger = () => (next: any) => (action: any) => {
  if (action.type.endsWith("rejected")) {
    // console.log(action); // Log the rejected action
    console.log(action.payload);
    if (action.payload?.status === 401) {
      //   next(setErrorInfo("global api error"));
    }
  } else if (action.type.endsWith("fulfilled")) {
    // console.log(action); // Log the fulfilled action
    // next(removeErrorInfo());
    // next(
    //   addErrorInfo({
    //     code: 401,
    //     message: "token expired",
    //   })
    // );
  }

  return next(action);
};
// Step 2.3: Configure the store dynamically
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // serializableCheck: {
      //   ignoredActions: [
      //     FLUSH,
      //     REHYDRATE,
      //     PAUSE,
      //     PERSIST,
      //     PURGE,
      //     REGISTER,
      //     "base/executeMutation/pending",
      //     "base/executeMutation/fulfilled",
      //     "base/executeMutation/rejected",
      //   ],

      //   // ignoredPaths: ["base.mutations", "base.mutations.error.meta.request"],
      //   // ignoredPaths: [
      //   //   "base.queries.getProfile({}).error.meta.request",
      //   //   "api.queries.getProfile.error.meta.request", // add this if your slice is named `api`
      //   // ],
      // },
      serializableCheck: false,
    }).concat(baseApi.middleware, rtkQueryErrorLogger as any),
  devTools: true,
});
setupListeners(store.dispatch);

export const persister = persistStore(store);
// persister.purge();

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
