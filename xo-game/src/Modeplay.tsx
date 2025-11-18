// หน้าเลือกโหมดเกม - Single Player (vs AI) หรือ Multiplayer (2 Players)
import './styles/Modeplay.css';

interface ModeplayProps {
  onSelectMode: (mode: 'single' | 'multiplayer') => void;
}

export function Modeplay({ onSelectMode }: ModeplayProps) {
  return (
    <div className="modeplay-container">
      <h1 className="title">XO Game</h1>
      <h2 className="subtitle">เลือกโหมดการเล่น</h2>

      <div className="mode-buttons">
        <button
          className="mode-button single-player"
          onClick={() => onSelectMode('single')}
        >
          <div className="buttonSinglePlayer"></div>
          <h3>Single Player</h3>
          <p>เล่นกับ AI</p>
        </button>

        <button
          className="mode-button multiplayer"
          onClick={() => onSelectMode('multiplayer')}
        >
          <div className="buttonMultiplayer"></div>
          <h3>Multiplayer</h3>
          <p>เล่น 2 คน</p>
        </button>
      </div>
    </div>
  );
}