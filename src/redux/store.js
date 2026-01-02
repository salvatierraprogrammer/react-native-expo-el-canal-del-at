import { configureStore } from "@reduxjs/toolkit";
import { ecApi } from "../service/ecApi";
import authSlice from "./slice/authSlice"; // Corregir la importación aquí

export const store = configureStore({
  reducer: {
    [ecApi.reducerPath]: ecApi.reducer,
    authSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ecApi.middleware),
});