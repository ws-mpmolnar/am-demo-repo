import { loadTodos, saveTodos, clearTodos } from '../localStorage';
import type { Todo } from '../../types/todo';

const mockTodos: Todo[] = [
  {
    id: '1',
    text: 'Test todo 1',
    completed: false,
    category: 'Personal',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    text: 'Test todo 2',
    completed: true,
    category: 'Work',
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02'),
  },
];

describe('localStorage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('saveTodos', () => {
    it('saves todos to localStorage', () => {
      saveTodos(mockTodos);
      
      const stored = localStorage.getItem('windsurf-todos');
      expect(stored).toBeTruthy();
      
      const parsed = JSON.parse(stored!);
      expect(parsed).toHaveLength(2);
      expect(parsed[0].text).toBe('Test todo 1');
    });

    it('handles save errors gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      // Mock localStorage.setItem to throw an error
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Storage full');
      });
      
      expect(() => saveTodos(mockTodos)).not.toThrow();
      expect(consoleSpy).toHaveBeenCalledWith('Error saving todos to localStorage:', expect.any(Error));
      
      consoleSpy.mockRestore();
    });
  });

  describe('loadTodos', () => {
    it('loads todos from localStorage', () => {
      // Save todos first
      saveTodos(mockTodos);
      
      const loaded = loadTodos();
      
      expect(loaded).toHaveLength(2);
      expect(loaded[0].text).toBe('Test todo 1');
      expect(loaded[0].createdAt).toBeInstanceOf(Date);
      expect(loaded[1].completed).toBe(true);
    });

    it('returns empty array when no todos stored', () => {
      const loaded = loadTodos();
      expect(loaded).toEqual([]);
    });

    it('handles load errors gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      // Store invalid JSON
      localStorage.setItem('windsurf-todos', 'invalid json');
      
      const loaded = loadTodos();
      expect(loaded).toEqual([]);
      expect(consoleSpy).toHaveBeenCalledWith('Error loading todos from localStorage:', expect.any(Error));
      
      consoleSpy.mockRestore();
    });
  });

  describe('clearTodos', () => {
    it('removes todos from localStorage', () => {
      saveTodos(mockTodos);
      expect(localStorage.getItem('windsurf-todos')).toBeTruthy();
      
      clearTodos();
      expect(localStorage.getItem('windsurf-todos')).toBeNull();
    });

    it('handles clear errors gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
        throw new Error('Storage error');
      });
      
      expect(() => clearTodos()).not.toThrow();
      expect(consoleSpy).toHaveBeenCalledWith('Error clearing todos from localStorage:', expect.any(Error));
      
      consoleSpy.mockRestore();
    });
  });
});
