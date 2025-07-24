import { render, screen, fireEvent } from '@testing-library/react';
import { TodoItem } from '../TodoItem';
import type { Todo } from '../../types/todo';

const mockTodo: Todo = {
  id: '1',
  text: 'Test todo',
  completed: false,
  category: 'Personal',
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
};

const mockProps = {
  todo: mockTodo,
  onToggle: vi.fn(),
  onDelete: vi.fn(),
  onEdit: vi.fn(),
};

describe('TodoItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders todo text and category', () => {
    render(<TodoItem {...mockProps} />);
    
    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(screen.getByText('Personal')).toBeInTheDocument();
  });

  it('calls onToggle when checkbox is clicked', () => {
    render(<TodoItem {...mockProps} />);
    
    const checkbox = screen.getByRole('button', { name: /toggle/i });
    fireEvent.click(checkbox);
    
    expect(mockProps.onToggle).toHaveBeenCalledWith('1');
  });

  it('calls onDelete when delete button is clicked', () => {
    render(<TodoItem {...mockProps} />);
    
    const deleteButton = screen.getByTitle('Delete');
    fireEvent.click(deleteButton);
    
    expect(mockProps.onDelete).toHaveBeenCalledWith('1');
  });

  it('enters edit mode when edit button is clicked', () => {
    render(<TodoItem {...mockProps} />);
    
    const editButton = screen.getByTitle('Edit');
    fireEvent.click(editButton);
    
    expect(screen.getByDisplayValue('Test todo')).toBeInTheDocument();
  });

  it('shows completed styling for completed todos', () => {
    const completedTodo = { ...mockTodo, completed: true };
    render(<TodoItem {...mockProps} todo={completedTodo} />);
    
    const todoText = screen.getByText('Test todo');
    expect(todoText).toHaveClass('line-through', 'text-gray-500');
  });

  it('calls onEdit when saving changes', () => {
    render(<TodoItem {...mockProps} />);
    
    // Enter edit mode
    const editButton = screen.getByTitle('Edit');
    fireEvent.click(editButton);
    
    // Change text
    const input = screen.getByDisplayValue('Test todo');
    fireEvent.change(input, { target: { value: 'Updated todo' } });
    
    // Save changes
    const saveButton = screen.getByTitle('Save');
    fireEvent.click(saveButton);
    
    expect(mockProps.onEdit).toHaveBeenCalledWith('1', 'Updated todo', 'Personal');
  });
});
