import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string | null; // null for Google login users
  role: string;
  avatar: string;
  loginMethod: 'email' | 'google';
}

export interface AuthState {
  users: User[];
  currentUser: User | null;
  isAuthenticated: boolean;
  error: string | null;
}

const loadUsers = (): User[] => {
  try {
    const saved = localStorage.getItem('users');
    if (saved) return JSON.parse(saved);
  } catch {}
  return [];
};

const loadCurrentUser = (): User | null => {
  try {
    const saved = localStorage.getItem('currentUser');
    if (saved) return JSON.parse(saved);
  } catch {}
  return null;
};

const initialState: AuthState = {
  users: loadUsers(),
  currentUser: loadCurrentUser(),
  isAuthenticated: !!loadCurrentUser(),
  error: null,
};

const nameFromEmail = (email: string): string => {
  const local = email.split('@')[0];
  return local
    .replace(/[._-]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginWithEmail: (state, action: PayloadAction<{ email: string; password: string }>) => {
      const { email, password } = action.payload;
      const existingUser = state.users.find(u => u.email === email);

      if (existingUser) {
        if (existingUser.loginMethod === 'google') {
          state.error = 'This email is registered with Google. Please use Google Sign In.';
          return;
        }
        if (existingUser.password !== password) {
          state.error = 'Wrong password. Please try again.';
          return;
        }
        state.currentUser = existingUser;
        state.isAuthenticated = true;
        state.error = null;
      } else {
        const name = nameFromEmail(email);
        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
        const newUser: User = {
          id: uuidv4(),
          name,
          email,
          password,
          role: 'Admin',
          avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${initials}`,
          loginMethod: 'email',
        };
        state.users.push(newUser);
        state.currentUser = newUser;
        state.isAuthenticated = true;
        state.error = null;
      }
    },

    loginWithGoogle: (state, action: PayloadAction<{ email: string; name: string; avatar?: string }>) => {
      const { email, name, avatar } = action.payload;
      const existingUser = state.users.find(u => u.email === email);

      if (existingUser) {
        state.currentUser = existingUser;
        state.isAuthenticated = true;
        state.error = null;
      } else {
        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
        const newUser: User = {
          id: uuidv4(),
          name,
          email,
          password: null,
          role: 'User',
          avatar: avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${initials}`,
          loginMethod: 'google',
        };
        state.users.push(newUser);
        state.currentUser = newUser;
        state.isAuthenticated = true;
        state.error = null;
      }
    },

    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      state.error = null;
    },

    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { loginWithEmail, loginWithGoogle, logout, clearError } = authSlice.actions;

export default authSlice.reducer;
