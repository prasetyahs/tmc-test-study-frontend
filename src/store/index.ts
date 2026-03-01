import { configureStore } from '@reduxjs/toolkit';
import todoReducer from './todoSlice';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    todos: todoReducer,
    auth: authReducer,
  },
});

store.subscribe(() => {
  try {
    const state = store.getState();
    const serializedTodos = JSON.stringify(state.todos.todos);
    localStorage.setItem('todos', serializedTodos);

    if (state.auth.currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(state.auth.currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
    localStorage.setItem('users', JSON.stringify(state.auth.users));
  } catch {
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

