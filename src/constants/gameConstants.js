// Game configuration constants
export const BOARD_SIZE = 3;
export const TOTAL_SQUARES = BOARD_SIZE * BOARD_SIZE;

export const PLAYER_SYMBOLS = {
  X: 'X',
  O: 'O'
};

export const DEFAULT_PLAYER_NAMES = {
  [PLAYER_SYMBOLS.X]: 'Player 1',
  [PLAYER_SYMBOLS.O]: 'Player 2'
};

export const INITIAL_GAME_BOARD = Array(BOARD_SIZE)
  .fill(null)
  .map(() => Array(BOARD_SIZE).fill(null));

export const GAME_STATUS = {
  PLAYING: 'playing',
  WON: 'won',
  DRAW: 'draw'
};
