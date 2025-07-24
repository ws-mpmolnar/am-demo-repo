import { useState, useMemo } from 'react';
import { TodoForm } from './components/TodoForm';
import { TodoItem } from './components/TodoItem';
import { TodoFilters } from './components/TodoFilters';
import { useTodos } from './hooks/useTodos';
import type { TodoFilter } from './types/todo';

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } = useTodos();
  const [filter, setFilter] = useState<TodoFilter>({ status: 'all', category: '' });

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      const statusMatch = 
        filter.status === 'all' ||
        (filter.status === 'active' && !todo.completed) ||
        (filter.status === 'completed' && todo.completed);
      
      const categoryMatch = !filter.category || todo.category === filter.category;
      
      return statusMatch && categoryMatch;
    });
  }, [todos, filter]);

  const counts = useMemo(() => {
    const total = todos.length;
    const active = todos.filter(todo => !todo.completed).length;
    const completed = todos.filter(todo => todo.completed).length;
    return { total, active, completed };
  }, [todos]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Windsurf Todo Showcase
          </h1>
          <p className="text-gray-600">
            A modern Todo app built with React, TypeScript, and Tailwind CSS
          </p>
        </div>

        {/* Add Todo Form */}
        <div className="mb-6">
          <TodoForm onAdd={addTodo} />
        </div>

        {/* Filters */}
        <div className="mb-6">
          <TodoFilters
            filter={filter}
            onFilterChange={setFilter}
            totalCount={counts.total}
            activeCount={counts.active}
            completedCount={counts.completed}
            onClearCompleted={clearCompleted}
          />
        </div>

        {/* Todo List */}
        <div className="space-y-3">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg mb-2">
                {todos.length === 0 ? '📝' : '🔍'}
              </div>
              <p className="text-gray-500">
                {todos.length === 0 
                  ? 'No todos yet. Add one above to get started!' 
                  : 'No todos match your current filters.'}
              </p>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-sm text-gray-500">
          <p>
            Built with ❤️ to showcase{' '}
            <a 
              href="https://codeium.com/windsurf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Windsurf IDE
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
