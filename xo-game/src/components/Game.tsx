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
  onBackToMenu: () => void;
}

const Game = ({ mode, onBackToMenu }: GameProps) => {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<string | null>(null);
  const [isDraw, setIsDraw] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [history, setHistory] = useState<GameRecord[]>([]);

  useEffect(() => {
    const winnerResult = checkWinner(board);
    if (winnerResult) {
      setWinner(winnerResult);
      setGameOver(true);
      saveToHistory(winnerResult, false);
    } else if (checkDraw(board)) {
      setIsDraw(true);
      setGameOver(true);
      saveToHistory(null, true);
    }
  }, [board]);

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

  // Single Player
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
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setIsDraw(false);
    setGameOver(false);
  };

  return (
    <div className="game">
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
        />

        {/* ปุ่มเริ่มเกมใหม่ */}
        <button onClick={resetGame} className="reset-button">
          🔄 เริ่มเกมใหม่
        </button>

        {/* ประวัติเกม */}
        <GameHistory history={history} onClearHistory={() => setHistory([])} />
      </div>
    </div>
  );
};

export default Game;
