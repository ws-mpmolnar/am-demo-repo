import type { TodoFilter } from '../types/todo';
import { CATEGORIES } from '../types/todo';

interface TodoFiltersProps {
  filter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  totalCount: number;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export const TodoFilters = ({
  filter,
  onFilterChange,
  totalCount,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFiltersProps) => {
  const statusFilters = [
    { key: 'all' as const, label: 'All', count: totalCount },
    { key: 'active' as const, label: 'Active', count: activeCount },
    { key: 'completed' as const, label: 'Completed', count: completedCount },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Status Filter */}
          <div className="flex gap-1">
            {statusFilters.map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => onFilterChange({ ...filter, status: key })}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  filter.status === key
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <select
            value={filter.category}
            onChange={(e) => onFilterChange({ ...filter, category: e.target.value })}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Clear Completed */}
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="btn-secondary text-sm"
          >
            Clear Completed ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
};
