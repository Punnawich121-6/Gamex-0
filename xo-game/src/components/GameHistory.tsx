import './GameHistory.css'
interface GameRecord {
  id: number;
  winner: string | null;
  isDraw: boolean;
  timestamp: Date;
  mode: string;
}

interface GameHistoryProps {
  history: GameRecord[];
  onClearHistory: () => void;
}

const GameHistory = ({ history, onClearHistory }: GameHistoryProps) => {
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('th-TH', {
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
        <h3>📊 ประวัติการเล่น</h3>
        {history.length > 0 && (
          <button onClick={onClearHistory} className="clear-button">
            🗑️ ล้าง
          </button>
        )}
      </div>

      {/* สถิติ */}
      {history.length > 0 && (
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">X ชนะ:</span>
            <span className="stat-value player-x">{getWinCount('X')}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">O ชนะ:</span>
            <span className="stat-value player-o">{getWinCount('O')}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">เสมอ:</span>
            <span className="stat-value draw">{getDrawCount()}</span>
          </div>
        </div>
      )}

      {/* รายการประวัติ */}
      <div className="history-list">
        {history.length === 0 ? (
          <p className="no-history">ยังไม่มีประวัติการเล่น</p>
        ) : (
          history.map((game) => (
            <div key={game.id} className="history-item">
              <div className="history-result">
                {game.isDraw ? (
                  <span className="result-draw">🤝 เสมอ</span>
                ) : (
                  <span className={`result-winner player-${game.winner?.toLowerCase()}`}>
                    🏆 {game.winner} ชนะ
                  </span>
                )}
              </div>
              <div className="history-meta">
                <span className="mode">{game.mode}</span>
                <span className="time">{formatTime(game.timestamp)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GameHistory;
