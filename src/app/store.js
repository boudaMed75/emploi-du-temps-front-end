import { configureStore } from "@reduxjs/toolkit";
import employeSlice from "../features/employe/employeSlice";

export const store = configureStore({
    reducer: {
       
        employe : employeSlice, // <-- Ajout du slice ici
    },
    // middleware: (getDefaultMiddleware) =>
    //     getDefaultMiddleware().concat(apiSlice.middleware),
    // devTools: true
});
