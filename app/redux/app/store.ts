import { configureStore } from "@reduxjs/toolkit";
import { animeReducer } from "../features/animeSlice";

const store = configureStore({
  reducer: {
    anime: animeReducer,
  },
  devTools: process.env.NODE_ENV === "development",
  middleware: getDefaultMiddleware => getDefaultMiddleware({ serializableCheck: false }),
});

export default store;
