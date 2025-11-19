import { useState } from 'react'
import './styles/App.css'
import { Modeplay } from './Modeplay'
import Game from './components/Game'

type GameMode = 'single' | 'multiplayer' | null;
function App() {
  const [gameMode, setGameMode] = useState<GameMode>(null)
  const [boardSize, setBoardSize] = useState<number>(3)

  const handleSelectMode = (mode: GameMode, size: number) => {
    setGameMode(mode)
    setBoardSize(size)
  }

  if (!gameMode) {
    return <Modeplay onSelectMode={handleSelectMode} />
  }

  return (
    <div className="app-container">
      <Game
        mode={gameMode}
        boardSize={boardSize}
        onBackToMenu={() => setGameMode(null)}
      />
    </div>
  )
}

export default App
