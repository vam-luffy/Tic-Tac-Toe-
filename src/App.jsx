import Player from './components/player.jsx';
import GameBoard from './components/gameBoard.jsx';
import Log from './components/log.jsx';
import { useState } from 'react';
import GameOver from './components/gameOver.jsx';
import { WINNING_COMBINATIONS } from './winning-combinations.js';


  const initialGameBoard=[
    [null,null,null],
    [null,null,null],
    [null,null,null]
  ];

  const playerSymbols = {
    X:'player 1',
    O:'player 2'
  }

  function deriveCurrentPlayer(gameTurns) {
    let currPlayer = 'X';

    if(gameTurns.length > 0 && gameTurns[0].player === 'X'){
      currPlayer = 'O';
    }
    return currPlayer;
  }



function deriveGameBoard(gameTurns) {
  let gameBoard = [...initialGameBoard.map((array)=>[...array])];

    for (const turn of gameTurns ){
        const {square,player} = turn;
        const {row,col} = square;
        gameBoard[row][col] = player;
    }
    return gameBoard;
}

function deriveWinner(gameBoard,players) {
  let winner;
    for (const combination of WINNING_COMBINATIONS){
      const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
      const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
      const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];

      if(firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol){
        winner = players[firstSquareSymbol];
      }
    }
    return winner;
}

function App() {
  // const [activePlayer, setActivePlayer] = useState('X');
  const [players,setplayers] = useState(playerSymbols);
  const [gameTurns, setGameTurns] = useState([]);
  const activePlayer = deriveCurrentPlayer(gameTurns);

    const gameBoard = deriveGameBoard(gameTurns);
    const winner = deriveWinner(gameBoard, players);

    let hasDraw=gameTurns.length === 9 && !winner;

  function handleClickSquare(rowIdx, colIdx) {
    
    setGameTurns((prevTurns)=>{
     const currPlayer = deriveCurrentPlayer(prevTurns);

      const updatedTurns = [{square:{
        row:rowIdx,
        col:colIdx,
      },player: currPlayer}, 
      ...prevTurns];
      return updatedTurns;
    });
    
  }

  function handleRematch() {
    setGameTurns([]);
  }

  function handleNameChange(symbol,newName){
    setplayers((prevplayers)=>{
      return{
        ...prevplayers,
        [symbol]:newName
      }
    })
  }

  return (
    <main>
      <div id='game-container'>
        <ol id="players" className='highlight-player'>
          <Player name={playerSymbols.X} symbol="X" isActive={activePlayer === 'X'} onChangeName={handleNameChange} />
          <Player name={playerSymbols.O} symbol="O" isActive={activePlayer === 'O'} onChangeName={handleNameChange} />
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} onRematch={handleRematch} />}
        <GameBoard onSelectSquare={handleClickSquare} activePlayerSymbol={activePlayer} board={gameBoard} />
      </div>
      <Log turns={gameTurns} />
    </main>
  )
}

export default App
