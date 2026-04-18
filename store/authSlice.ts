import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Account = {
  email: string;
  password: string;
};

type AuthState = {
  accounts: Account[];
  currentUserEmail: string | null;
  error: string | null;
};

const initialState: AuthState = {
  accounts: [],
  currentUserEmail: null,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    register(state, action: PayloadAction<Account>) {
      const email = action.payload.email.trim().toLowerCase();
      const exists = state.accounts.some((a) => a.email === email);
      if (exists) {
        state.error = "An account with this email already exists";
        return;
      }
      state.accounts.push({ email, password: action.payload.password });
      state.currentUserEmail = email;
      state.error = null;
    },
    login(state, action: PayloadAction<Account>) {
      const email = action.payload.email.trim().toLowerCase();
      const account = state.accounts.find((a) => a.email === email);
      if (!account || account.password !== action.payload.password) {
        state.error = "Invalid email or password";
        return;
      }
      state.currentUserEmail = email;
      state.error = null;
    },
    logout(state) {
      state.currentUserEmail = null;
      state.error = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const { register, login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
