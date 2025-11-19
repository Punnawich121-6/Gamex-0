import { useState } from 'react';
import './styles/Modeplay.css';

interface ModeplayProps {
  onSelectMode: (mode: 'single' | 'multiplayer', boardSize: number) => void;
}

export function Modeplay({ onSelectMode }: ModeplayProps) {
  const [selectedMode, setSelectedMode] = useState<'single' | 'multiplayer' | null>(null);
  const [boardSize, setBoardSize] = useState<number>(3);
  const [customSize, setCustomSize] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleStart = () => {
    if (selectedMode) {
      if (boardSize < 3 || boardSize > 100) {
        setError('กรุณาเลือกขนาดระหว่าง 3-100');
        return;
      }
      onSelectMode(selectedMode, boardSize);
    }
  };

  const handleCustomSizeChange = (value: string) => {
    setCustomSize(value);
    setError('');

    const num = parseInt(value);
    if (value && !isNaN(num)) {
      if (num >= 3 && num <= 100) {
        setBoardSize(num);
      } else if (num < 3) {
        setError('ขนาดต่ำสุดคือ 3x3');
      } else if (num > 100) {
        setError('ขนาดสูงสุดคือ 100x100');
      }
    }
  };

  const handlePresetSize = (size: number) => {
    setBoardSize(size);
    setCustomSize('');
    setError('');
  };

  if (!selectedMode) {
    return (
      <div className="modeplay-container">
        <h1 className="title">XO Game</h1>
        <h2 className="subtitle">เลือกโหมดการเล่น</h2>

        <div className="mode-buttons">
          <button
            className="mode-button single-player"
            onClick={() => setSelectedMode('single')}
          >
            <div className="buttonSinglePlayer"></div>
            <h3>Single Player</h3>
            <p>เล่นกับ AI</p>
          </button>

          <button
            className="mode-button multiplayer"
            onClick={() => setSelectedMode('multiplayer')}
          >
            <div className="buttonMultiplayer"></div>
            <h3>Multiplayer</h3>
            <p>เล่น 2 คน</p>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modeplay-container">
      <h1 className="title">XO Game</h1>
      <h2 className="subtitle">เลือกขนาดตาราง</h2>

      <div className="board-size-selection">
        <div className="size-options">
          {[3, 4, 5].map((size) => (
            <button
              key={size}
              className={`size-button ${boardSize === size && !customSize ? 'selected' : ''}`}
              onClick={() => handlePresetSize(size)}
            >
              <div className="size-preview-small">
                {Array.from({ length: size }).map((_, i) => (
                  <div key={i} className="preview-row">
                    {Array.from({ length: size }).map((_, j) => (
                      <div key={j} className="preview-cell" />
                    ))}
                  </div>
                ))}
              </div>
              <span className="size-label">{size}×{size}</span>
            </button>
          ))}
        </div>

        <div className="custom-size-section">
          <label className="custom-size-label">
            หรือกำหนดขนาดเอง (3-100):
          </label>
          <input
            type="number"
            min="3"
            max="100"
            value={customSize}
            onChange={(e) => handleCustomSizeChange(e.target.value)}
            placeholder="เช่น 50"
            className="custom-size-input"
          />
          {customSize && (
            <div className="current-size-display">
              ขนาดที่เลือก: {boardSize}×{boardSize}
            </div>
          )}
          {error && <div className="error-message">{error}</div>}
        </div>

        <div className="action-buttons">
          <button className="back-btn" onClick={() => setSelectedMode(null)}>
            ← ย้อนกลับ
          </button>
          <button className="start-btn" onClick={handleStart}>
            เริ่มเกม →
          </button>
        </div>
      </div>
    </div>
  );
}