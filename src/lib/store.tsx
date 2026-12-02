import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./slice/api/apiSlice";
import userAuthSlice from "./slice/userAuthSlice";
import authSlice from "./slice/authSlice";
import confirmSlice from "./slice/confirmSlice";
import filterSlice from "./slice/filterSlice";
import signUpSlice from "./slice/signUpSlice";
import filterFormSlice from "./slice/filterFormSlice";
import compareSlice from "./slice/compareSlice";
import filterTabSlice from "./slice/filterTabSlice";
import locationSlice from "./slice/locationSlice";
import activeSlice from "./slice/activeSlice";
export const makeStore = () => {
  return configureStore({
    reducer: {
      [apiSlice.reducerPath]: apiSlice.reducer,
      auth: authSlice,
      filter: filterSlice,
      userAuth: userAuthSlice,
      confirm: confirmSlice,
      formData: signUpSlice,
      filterData: filterFormSlice,
      compare: compareSlice,
      filterTab: filterTabSlice,
      location: locationSlice,
      activeTab:activeSlice
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          // Ignore these action types
          ignoredActions: ['auth/setPendingDownload'],
          ignoredActionPaths: ['auth.pendingDownload', 'meta.baseQueryMeta'],
          // Ignore these paths in the state
          ignoredPaths: ['auth.pendingDownload'],
        },
      }).concat(apiSlice.middleware),
    devTools: process.env.NODE_ENV !== "production",
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
