interface BoardProps {
  board: (string | null)[];
  onCellClick: (index: number) => void;
  disabled: boolean;
  size: number;
}
const Board = ({ board, onCellClick, disabled, size }: BoardProps) => {
  const getCellSize = () => {
    const maxBoardHeight = window.innerHeight * 0.6;
    const maxBoardWidth = window.innerWidth * 0.5;

    const maxBoardSize = Math.min(maxBoardHeight, maxBoardWidth);

    const cellSize = Math.floor((maxBoardSize - (size + 1) * 8) / size);

    return Math.max(12, Math.min(100, cellSize));
  };

  const getFontSize = (cellSize: number) => {
    if (cellSize >= 80) return '3rem';
    if (cellSize >= 60) return '2.5rem';
    if (cellSize >= 40) return '2rem';
    if (cellSize >= 30) return '1.5rem';
    if (cellSize >= 20) return '1rem';
    if (cellSize >= 15) return '0.7rem';
    return '0.5rem';
  };

  const cellSize = getCellSize();
  const fontSize = getFontSize(cellSize);

  return (
    <div
      className="board"
      style={{
        gridTemplateColumns: `repeat(${size}, 1fr)`,
        gridTemplateRows: `repeat(${size}, 1fr)`,
        width: 'fit-content',
        height: 'fit-content',
      }}
    >
      {board.map((cell, index) => (
        <button
          key={index}
          className={`cell ${cell ? 'filled' : ''}`}
          onClick={() => onCellClick(index)}
          disabled={disabled || cell !== null}
          style={{
            fontSize: fontSize,
            width: `${cellSize}px`,
            height: `${cellSize}px`,
          }}
        >
          {cell}
        </button>
      ))}
    </div>
  );
};
export default Board;
