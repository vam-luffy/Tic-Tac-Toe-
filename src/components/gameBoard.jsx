
import { memo } from 'react';
import PropTypes from 'prop-types';

const GameBoard = memo(function GameBoard({ onSelectSquare, board }) {
    return (
        <ol id="game-board">
            {board.map((row, rowIdx) => (
                <li key={rowIdx}>
                    <ol>
                        {row.map((playerSymbol, colIdx) => (
                            <li key={colIdx}>
                                <button 
                                    onClick={() => onSelectSquare(rowIdx, colIdx)} 
                                    disabled={playerSymbol != null}
                                    aria-label={`Square ${rowIdx + 1}, ${colIdx + 1}${playerSymbol ? `, played by ${playerSymbol}` : ', empty'}`}
                                    className={playerSymbol ? `square-${playerSymbol.toLowerCase()}` : 'square-empty'}
                                >
                                    {playerSymbol}
                                </button>
                            </li>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>
    );
});

GameBoard.propTypes = {
    onSelectSquare: PropTypes.func.isRequired,
    board: PropTypes.arrayOf(
        PropTypes.arrayOf(PropTypes.string)
    ).isRequired
};

export default GameBoard;