import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

export interface SubTodo {
  id: string;
  title: string;
  completed: boolean;
}

export interface Todo {
  id: string;
  userId: string;
  title: string;
  dueDate: string;
  completed: boolean;
  subTodos: SubTodo[];
}

export interface TodoState {
  todos: Todo[];
}

const loadState = (): Todo[] => {
  try {
    const serializedState = localStorage.getItem('todos');
    if (serializedState === null) {
      return [];
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return [];
  }
};

const initialState: TodoState = {
  todos: loadState(),
};

export const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<{ userId: string; title: string; dueDate: string }>) => {
      state.todos.push({
        id: uuidv4(),
        userId: action.payload.userId,
        title: action.payload.title,
        dueDate: action.payload.dueDate,
        completed: false,
        subTodos: [],
      });
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    editTodo: (state, action: PayloadAction<{ id: string; title: string; dueDate?: string }>) => {
      const todo = state.todos.find(t => t.id === action.payload.id);
      if (todo) {
        if (action.payload.title !== undefined) todo.title = action.payload.title;
        if (action.payload.dueDate !== undefined) todo.dueDate = action.payload.dueDate;
      }
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter(t => t.id !== action.payload);
    },
    addSubTodo: (state, action: PayloadAction<{ todoId: string; title: string }>) => {
      const todo = state.todos.find(t => t.id === action.payload.todoId);
      if (todo) {
        todo.subTodos.push({
          id: uuidv4(),
          title: action.payload.title,
          completed: false,
        });
      }
    },
    toggleSubTodo: (state, action: PayloadAction<{ todoId: string; subTodoId: string }>) => {
      const todo = state.todos.find(t => t.id === action.payload.todoId);
      if (todo) {
        const subTodo = todo.subTodos.find(st => st.id === action.payload.subTodoId);
        if (subTodo) {
          subTodo.completed = !subTodo.completed;
        }
      }
    },
    deleteSubTodo: (state, action: PayloadAction<{ todoId: string; subTodoId: string }>) => {
      const todo = state.todos.find(t => t.id === action.payload.todoId);
      if (todo) {
        todo.subTodos = todo.subTodos.filter(st => st.id !== action.payload.subTodoId);
      }
    },
  },
});

export const { addTodo, toggleTodo, editTodo, deleteTodo, addSubTodo, toggleSubTodo, deleteSubTodo } = todoSlice.actions;

export default todoSlice.reducer;
