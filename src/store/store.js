import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../feature/counterSlice";
import authReducer from "../feature/authSlice";
import auserReducer from "../feature/userSlice";
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
    users: auserReducer,
  },
});

export default store;
