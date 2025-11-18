import { useState } from 'react'
import './styles/App.css'
import { Modeplay } from './Modeplay'
import Game from './components/Game'

type GameMode = 'single' | 'multiplayer' | null;
function App() {
  const [gameMode, setGameMode] = useState<GameMode>(null)

  if (!gameMode) {
    return <Modeplay onSelectMode={setGameMode} />
  }

  return (
    <div className="app-container">
      <Game mode={gameMode} onBackToMenu={() => setGameMode(null)} />
    </div>
  )
}

export default App
