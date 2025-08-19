import Player from './components/player.jsx';
import GameBoard from './components/gameBoard.jsx';
import Log from './components/log.jsx';
import GameOver from './components/gameOver.jsx';
import { useGameState } from './hooks/useGameState.js';
import { DEFAULT_PLAYER_NAMES } from './constants/gameConstants.js';


function App() {
  const {
    players,
    gameTurns,
    activePlayer,
    gameBoard,
    winner,
    hasDraw,
    handleClickSquare,
    handleRematch,
    handleNameChange
  } = useGameState();

  return (
    <main>
      <div id='game-container'>
        <ol id="players" className='highlight-player'>
          <Player 
            name={DEFAULT_PLAYER_NAMES.X} 
            symbol="X" 
            isActive={activePlayer === 'X'} 
            onChangeName={handleNameChange} 
          />
          <Player 
            name={DEFAULT_PLAYER_NAMES.O} 
            symbol="O" 
            isActive={activePlayer === 'O'} 
            onChangeName={handleNameChange} 
          />
        </ol>
        {(winner || hasDraw) && (
          <GameOver winner={winner} onRematch={handleRematch} />
        )}
        <GameBoard 
          onSelectSquare={handleClickSquare} 
          activePlayerSymbol={activePlayer} 
          board={gameBoard} 
        />
      </div>
      <Log turns={gameTurns} />
    </main>
  )
}

export default App
