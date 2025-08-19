import { memo } from 'react';
import PropTypes from 'prop-types';

const GameOver = memo(function GameOver({ winner, onRematch }) {
  return (
    <div id="game-over">
      <h2>Game Over!</h2>
      {winner ? (
        <p>🎉 <strong>{winner}</strong> wins! 🎉</p>
      ) : (
        <p>🤝 It&apos;s a draw! 🤝</p>
      )}
      <button onClick={onRematch} aria-label="Start a new game">
        Play Again
      </button>
    </div>
  );
});

GameOver.propTypes = {
  winner: PropTypes.string,
  onRematch: PropTypes.func.isRequired
};

export default GameOver;
