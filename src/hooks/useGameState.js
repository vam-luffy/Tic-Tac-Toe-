import { useState, useMemo, useCallback } from 'react';
import { DEFAULT_PLAYER_NAMES, TOTAL_SQUARES } from '../constants/gameConstants';
import { deriveGameBoard, deriveWinner, deriveCurrentPlayer } from '../utils/gameLogic';

export function useGameState() {
  const [players, setPlayers] = useState(DEFAULT_PLAYER_NAMES);
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = deriveCurrentPlayer(gameTurns);
  const gameBoard = useMemo(() => deriveGameBoard(gameTurns), [gameTurns]);
  const winner = useMemo(() => deriveWinner(gameBoard, players), [gameBoard, players]);
  const hasDraw = gameTurns.length === TOTAL_SQUARES && !winner;

  const handleClickSquare = useCallback((rowIdx, colIdx) => {
    setGameTurns((prevTurns) => {
      const currPlayer = deriveCurrentPlayer(prevTurns);
      const updatedTurns = [{
        square: { row: rowIdx, col: colIdx },
        player: currPlayer
      }, ...prevTurns];
      return updatedTurns;
    });
  }, []);

  const handleRematch = useCallback(() => {
    setGameTurns([]);
  }, []);

  const handleNameChange = useCallback((symbol, newName) => {
    setPlayers((prevPlayers) => ({
      ...prevPlayers,
      [symbol]: newName
    }));
  }, []);

  return {
    players,
    gameTurns,
    activePlayer,
    gameBoard,
    winner,
    hasDraw,
    handleClickSquare,
    handleRematch,
    handleNameChange
  };
}
