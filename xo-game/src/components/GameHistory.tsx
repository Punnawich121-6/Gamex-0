import './GameHistory.css'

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

interface GameHistoryProps {
  history: GameRecord[];
  onClearHistory: () => void;
  onReplay: (gameRecord: GameRecord) => void;
  isLoading?: boolean;
}

const GameHistory = ({ history, onClearHistory, onReplay, isLoading = false }: GameHistoryProps) => {
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getWinCount = (player: string) => {
    return history.filter((game) => game.winner === player).length;
  };

  const getDrawCount = () => {
    return history.filter((game) => game.isDraw).length;
  };

  return (
    <div className="game-history">
      <div className="history-header">
        <h3>Game History</h3>
        {history.length > 0 && (
          <button onClick={onClearHistory} className="clear-button">
            Clear
          </button>
        )}
      </div>

      {/* Statistics */}
      {history.length > 0 && (
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">X Wins:</span>
            <span className="stat-value player-x">{getWinCount('X')}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">O Wins:</span>
            <span className="stat-value player-o">{getWinCount('O')}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Draws:</span>
            <span className="stat-value draw">{getDrawCount()}</span>
          </div>
        </div>
      )}

      <div className="history-list">
        {isLoading ? (
          <p className="no-history">Loading...</p>
        ) : history.length === 0 ? (
          <p className="no-history">No game history</p>
        ) : (
          history.map((game) => (
            <div key={game.id} className="history-item" onClick={() => onReplay(game)}>
              <div className="history-result">
                {game.isDraw ? (
                  <span className="result-draw">Draw</span>
                ) : (
                  <span className={`result-winner player-${game.winner?.toLowerCase()}`}>
                    {game.winner} Wins
                  </span>
                )}
              </div>
              <div className="history-meta">
                <span className="mode">{game.mode}</span>
                <span className="board-size">{game.boardSize}×{game.boardSize}</span>
                <span className="time">{formatTime(game.timestamp)}</span>
              </div>
              <div className="replay-hint">
                Click to view replay
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GameHistory;
