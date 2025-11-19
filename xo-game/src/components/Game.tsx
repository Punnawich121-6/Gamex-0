// Main Game Component
import { useState, useEffect } from 'react';
import Board from './Board';
import GameHistory from './GameHistory';
import ReplayControls from './ReplayControls';
import { checkWinner, checkDraw } from '../utils/gameLogic';
import { fetchGameHistory, saveGame, clearAllHistory } from '../services/api';
import './Game.css';

interface Move {
  index: number;
  player: 'X' | 'O';
  timestamp: number;
}

interface GameRecord {
  id: number;
  moves: Move[];
  boardSize: number;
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
  const [currentMoves, setCurrentMoves] = useState<Move[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  // Replay mode states
  const [isReplayMode, setIsReplayMode] = useState(false);
  const [replayData, setReplayData] = useState<GameRecord | null>(null);
  const [replayMove, setReplayMove] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Load game history from database on mount
  useEffect(() => {
    const loadHistory = async () => {
      setIsLoadingHistory(true);
      try {
        const games = await fetchGameHistory();
        setHistory(games);
      } catch (error) {
        console.error('Failed to load game history:', error);
      } finally {
        setIsLoadingHistory(false);
      }
    };

    loadHistory();
  }, []);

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

  const saveToHistory = async (winner: string | null, isDraw: boolean) => {
    const newRecord: GameRecord = {
      id: Date.now(),
      moves: currentMoves,
      boardSize: boardSize,
      winner,
      isDraw,
      timestamp: new Date(),
      mode: mode === 'single' ? 'Single Player' : 'Multiplayer',
    };

    try {
      // Save to database
      await saveGame(newRecord);

      // Update state
      setHistory((prev) => [newRecord, ...prev]);
    } catch (error) {
      console.error('Failed to save game to database:', error);
      // Update state even if save fails
      setHistory((prev) => [newRecord, ...prev]);
    }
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

    // Record move
    const newMove: Move = {
      index,
      player: currentPlayer,
      timestamp: Date.now(),
    };
    setCurrentMoves((prev) => [...prev, newMove]);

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

      // Record AI move
      const newMove: Move = {
        index: randomIndex,
        player: 'O',
        timestamp: Date.now(),
      };
      setCurrentMoves((prev) => [...prev, newMove]);

      setCurrentPlayer('X');
    }
  };

  const resetGame = () => {
    setBoard(Array(boardSize * boardSize).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setIsDraw(false);
    setGameOver(false);
    setCurrentMoves([]);
  };

  // ฟังก์ชัน Replay
  const startReplay = (gameRecord: GameRecord) => {
    setIsReplayMode(true);
    setReplayData(gameRecord);
    setReplayMove(0);
    setIsPlaying(false);
    setBoard(Array(gameRecord.boardSize * gameRecord.boardSize).fill(null));
  };

  const exitReplay = () => {
    setIsReplayMode(false);
    setReplayData(null);
    setReplayMove(0);
    setIsPlaying(false);
    resetGame();
  };

  const applyReplayMoves = (moveCount: number) => {
    if (!replayData) return;

    const newBoard = Array(replayData.boardSize * replayData.boardSize).fill(null);
    for (let i = 0; i < moveCount && i < replayData.moves.length; i++) {
      const move = replayData.moves[i];
      newBoard[move.index] = move.player;
    }
    setBoard(newBoard);
  };

  const handleReplayPlay = () => {
    setIsPlaying(true);
  };

  const handleReplayPause = () => {
    setIsPlaying(false);
  };

  const handleReplayStepBack = () => {
    const newMove = Math.max(0, replayMove - 1);
    setReplayMove(newMove);
    applyReplayMoves(newMove);
  };

  const handleReplayStepForward = () => {
    if (!replayData) return;
    const newMove = Math.min(replayData.moves.length, replayMove + 1);
    setReplayMove(newMove);
    applyReplayMoves(newMove);
  };

  const handleReplayReset = () => {
    setReplayMove(0);
    applyReplayMoves(0);
    setIsPlaying(false);
  };

  const handleReplayEnd = () => {
    if (!replayData) return;
    setReplayMove(replayData.moves.length);
    applyReplayMoves(replayData.moves.length);
    setIsPlaying(false);
  };

  const handleReplaySeek = (move: number) => {
    setReplayMove(move);
    applyReplayMoves(move);
    setIsPlaying(false);
  };

  // Auto-play effect
  useEffect(() => {
    if (!isPlaying || !replayData) return;

    if (replayMove >= replayData.moves.length) {
      setIsPlaying(false);
      return;
    }

    const timer = setTimeout(() => {
      const newMove = replayMove + 1;
      setReplayMove(newMove);
      applyReplayMoves(newMove);
    }, 800); // ความเร็วในการเล่น replay (800ms ต่อ move)

    return () => clearTimeout(timer);
  }, [isPlaying, replayMove, replayData]);

  return (
    <div className="game-container">
      <div className="game-main">
        <div className="game-header">
          <button onClick={onBackToMenu} className="back-button">
            Back to Menu
          </button>
          <h1>XO Game - {mode === 'single' ? 'Single Player' : 'Multiplayer'}</h1>
        </div>

        <div className="game-content">
          {/* Game Status */}
          {!isReplayMode && (
            <div className="game-status">
              {winner ? (
                <h2 className="status-winner">Winner: {winner}</h2>
              ) : isDraw ? (
                <h2 className="status-draw">Draw</h2>
              ) : (
                <h2 className="status-turn">
                  Current Turn: <span className={`player-${currentPlayer}`}>{currentPlayer}</span>
                </h2>
              )}
            </div>
          )}

          {/* Replay Controls */}
          {isReplayMode && replayData && (
            <ReplayControls
              currentMove={replayMove}
              totalMoves={replayData.moves.length}
              isPlaying={isPlaying}
              onPlay={handleReplayPlay}
              onPause={handleReplayPause}
              onStepBack={handleReplayStepBack}
              onStepForward={handleReplayStepForward}
              onReset={handleReplayReset}
              onEnd={handleReplayEnd}
              onSeek={handleReplaySeek}
              onExitReplay={exitReplay}
            />
          )}

          <Board
            board={board}
            onCellClick={handleCellClick}
            disabled={gameOver || (mode === 'single' && currentPlayer === 'O') || isReplayMode}
            size={isReplayMode && replayData ? replayData.boardSize : boardSize}
          />

          {!isReplayMode && (
            <button onClick={resetGame} className="reset-button">
              New Game
            </button>
          )}
        </div>
      </div>

      <div className="game-sidebar">
        <GameHistory
          history={history}
          onClearHistory={async () => {
            try {
              await clearAllHistory();
              setHistory([]);
            } catch (error) {
              console.error('Failed to clear history:', error);
              alert('Failed to clear history. Please try again.');
            }
          }}
          onReplay={startReplay}
          isLoading={isLoadingHistory}
        />
      </div>
    </div>
  );
};

export default Game;
