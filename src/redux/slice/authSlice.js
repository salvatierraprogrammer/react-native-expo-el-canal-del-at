import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  role: 'guest',
  idToken: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setUser: (state, action) => {
      const { user, role } = action.payload;
      state.user = user;
      state.role = role || 'guest';
    },

    setIdToken: (state, action) => {
      state.idToken = action.payload;
    },

    clearUser: (state) => {
      state.user = null;
      state.role = 'guest';
      state.idToken = null;
    },
  },
});

export const { setUser, setIdToken, clearUser } = authSlice.actions;
export default authSlice.reducer;
