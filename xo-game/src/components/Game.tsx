// คอมโพเนนต์หลักเกม
import { useState, useEffect } from 'react';
import Board from './Board';
import GameHistory from './GameHistory';
import { checkWinner, checkDraw } from '../utils/gameLogic';
import './Game.css';

interface GameRecord {
  id: number;
  winner: string | null;
  isDraw: boolean;
  timestamp: Date;
  mode: string;
}

interface GameProps {
  mode: 'single' | 'multiplayer';
  boardSize: number;
  onBackToMenu: () => void;
}

const Game = ({ mode, boardSize, onBackToMenu }: GameProps) => {
  const [board, setBoard] = useState<(string | null)[]>(Array(boardSize * boardSize).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<string | null>(null);
  const [isDraw, setIsDraw] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [history, setHistory] = useState<GameRecord[]>([]);

  useEffect(() => {
    const winnerResult = checkWinner(board, boardSize);
    if (winnerResult) {
      setWinner(winnerResult);
      setGameOver(true);
      saveToHistory(winnerResult, false);
    } else if (checkDraw(board, boardSize)) {
      setIsDraw(true);
      setGameOver(true);
      saveToHistory(null, true);
    }
  }, [board, boardSize]);

  const saveToHistory = (winner: string | null, isDraw: boolean) => {
    const newRecord: GameRecord = {
      id: Date.now(),
      winner,
      isDraw,
      timestamp: new Date(),
      mode: mode === 'single' ? 'Single Player' : 'Multiplayer',
    };
    setHistory((prev) => [newRecord, ...prev]);
  };

  useEffect(() => {
    if (mode === 'single' && currentPlayer === 'O' && !gameOver) {
      const timer = setTimeout(() => {
        makeAIMove();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentPlayer, gameOver, mode]);

  const handleCellClick = (index: number) => {
    if (board[index] || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
  };

  const makeAIMove = () => {
    const emptyIndices = board
      .map((cell, index) => (cell === null ? index : null))
      .filter((val) => val !== null) as number[];

    if (emptyIndices.length > 0) {
      const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
      const newBoard = [...board];
      newBoard[randomIndex] = 'O';
      setBoard(newBoard);
      setCurrentPlayer('X');
    }
  };

  const resetGame = () => {
    setBoard(Array(boardSize * boardSize).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setIsDraw(false);
    setGameOver(false);
  };

  return (
    <div className="game-container">
      <div className="game-main">
        <div className="game-header">
          <button onClick={onBackToMenu} className="back-button">
            ← กลับหน้าหลัก
          </button>
          <h1>XO Game - {mode === 'single' ? 'Single Player' : 'Multiplayer'}</h1>
        </div>

        <div className="game-content">
          {/* สถานะเกม */}
          <div className="game-status">
            {winner ? (
              <h2 className="status-winner">🎉 {winner} ชนะ!</h2>
            ) : isDraw ? (
              <h2 className="status-draw">เสมอ!</h2>
            ) : (
              <h2 className="status-turn">
                ตาของ: <span className={`player-${currentPlayer}`}>{currentPlayer}</span>
              </h2>
            )}
          </div>

          <Board
            board={board}
            onCellClick={handleCellClick}
            disabled={gameOver || (mode === 'single' && currentPlayer === 'O')}
            size={boardSize}
          />

          <button onClick={resetGame} className="reset-button">
            🔄 เริ่มเกมใหม่
          </button>
        </div>
      </div>

      <div className="game-sidebar">
        <GameHistory history={history} onClearHistory={() => setHistory([])} />
      </div>
    </div>
  );
};

export default Game;
