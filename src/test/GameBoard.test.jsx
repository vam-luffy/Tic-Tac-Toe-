import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import GameBoard from '../components/gameBoard.jsx';

describe('GameBoard Component', () => {
  const mockBoard = [
    [null, 'X', null],
    ['O', null, 'X'],
    [null, null, 'O']
  ];

  const mockOnSelectSquare = vi.fn();

  it('renders the game board correctly', () => {
    render(<GameBoard board={mockBoard} onSelectSquare={mockOnSelectSquare} />);
    
    // Check if all squares are rendered
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(9);
  });

  it('displays player symbols correctly', () => {
    render(<GameBoard board={mockBoard} onSelectSquare={mockOnSelectSquare} />);
    
    expect(screen.getByText('X')).toBeInTheDocument();
    expect(screen.getByText('O')).toBeInTheDocument();
  });

  it('calls onSelectSquare when empty square is clicked', () => {
    render(<GameBoard board={mockBoard} onSelectSquare={mockOnSelectSquare} />);
    
    // Find an empty square and click it
    const emptySquare = screen.getByLabelText(/Square 1, 1, empty/);
    fireEvent.click(emptySquare);
    
    expect(mockOnSelectSquare).toHaveBeenCalledWith(0, 0);
  });

  it('disables squares that are already occupied', () => {
    render(<GameBoard board={mockBoard} onSelectSquare={mockOnSelectSquare} />);
    
    const occupiedSquare = screen.getByLabelText(/Square 1, 2, played by X/);
    expect(occupiedSquare).toBeDisabled();
  });
});
