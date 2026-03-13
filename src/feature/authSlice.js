import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  isLoggind: false,
  user: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.isLoggind = true;
      state.user = action.payload;
    },
    logOut: (state) => {
      ((state.isLoggind = false), (state.user = null));
    },
  },
});

export const { logOut, login } = authSlice.actions;
export default authSlice.reducer;
