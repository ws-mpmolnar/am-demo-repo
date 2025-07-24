import { useReducer, useEffect } from 'react';
import type { Todo, TodoAction } from '../types/todo';
import { loadTodos, saveTodos } from '../utils/localStorage';

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const todoReducer = (state: Todo[], action: TodoAction): Todo[] => {
  switch (action.type) {
    case 'ADD_TODO': {
      const newTodo: Todo = {
        ...action.payload,
        id: generateId(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      return [newTodo, ...state];
    }
    
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
          : todo
      );
    
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload);
    
    case 'EDIT_TODO':
      return state.map(todo =>
        todo.id === action.payload.id
          ? {
              ...todo,
              text: action.payload.text,
              category: action.payload.category,
              updatedAt: new Date(),
            }
          : todo
      );
    
    case 'CLEAR_COMPLETED':
      return state.filter(todo => !todo.completed);
    
    case 'LOAD_TODOS':
      return action.payload;
    
    default:
      return state;
  }
};

export const useTodos = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = loadTodos();
    dispatch({ type: 'LOAD_TODOS', payload: savedTodos });
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    if (todos.length > 0 || loadTodos().length > 0) {
      saveTodos(todos);
    }
  }, [todos]);

  const addTodo = (text: string, category: string) => {
    if (text.trim()) {
      dispatch({
        type: 'ADD_TODO',
        payload: { text: text.trim(), category, completed: false },
      });
    }
  };

  const toggleTodo = (id: string) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  };

  const deleteTodo = (id: string) => {
    dispatch({ type: 'DELETE_TODO', payload: id });
  };

  const editTodo = (id: string, text: string, category: string) => {
    if (text.trim()) {
      dispatch({
        type: 'EDIT_TODO',
        payload: { id, text: text.trim(), category },
      });
    }
  };

  const clearCompleted = () => {
    dispatch({ type: 'CLEAR_COMPLETED' });
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
  };
};export const CATEGORIES = [
  'Personal',
  'Work',
  'Shopping',
  'Health',
  'Learning',
  'Travel',
  'Other'
] as const;

