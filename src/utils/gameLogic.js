import { INITIAL_GAME_BOARD, PLAYER_SYMBOLS } from '../constants/gameConstants';
import { WINNING_COMBINATIONS } from '../winning-combinations';

export function deriveCurrentPlayer(gameTurns) {
  let currPlayer = PLAYER_SYMBOLS.X;
  
  if (gameTurns.length > 0 && gameTurns[0].player === PLAYER_SYMBOLS.X) {
    currPlayer = PLAYER_SYMBOLS.O;
  }
  return currPlayer;
}

export function deriveGameBoard(gameTurns) {
  // Deep clone the initial board to avoid mutations
  const gameBoard = INITIAL_GAME_BOARD.map(row => [...row]);

  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }
  return gameBoard;
}

export function deriveWinner(gameBoard, players) {
  for (const combination of WINNING_COMBINATIONS) {
    const [first, second, third] = combination;
    const firstSquareSymbol = gameBoard[first.row][first.column];
    const secondSquareSymbol = gameBoard[second.row][second.column];
    const thirdSquareSymbol = gameBoard[third.row][third.column];

    if (
      firstSquareSymbol && 
      firstSquareSymbol === secondSquareSymbol && 
      firstSquareSymbol === thirdSquareSymbol
    ) {
      return players[firstSquareSymbol];
    }
  }
  return null;
}

export function isValidMove(gameBoard, row, col) {
  return gameBoard[row] && gameBoard[row][col] === null;
}

export function getGameStatus(winner, gameTurns, totalSquares) {
  if (winner) return 'won';
  if (gameTurns.length === totalSquares) return 'draw';
  return 'playing';
}
