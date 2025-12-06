import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Authstore";
export const store = configureStore({
    reducer: {
        auth: authReducer,
    },
});
export default store;