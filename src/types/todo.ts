export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TodoFilter {
  status: 'all' | 'active' | 'completed';
  category: string;
}

export type TodoAction = 
  | { type: 'ADD_TODO'; payload: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'EDIT_TODO'; payload: { id: string; text: string; category: string } }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'LOAD_TODOS'; payload: Todo[] };

export const CATEGORIES = [
  'Personal',
  'Work',
  'Shopping',
  'Health',
  'Learning',
  'Other'
] as const;

export type Category = typeof CATEGORIES[number];
