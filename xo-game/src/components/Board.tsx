interface BoardProps {
  board: (string | null)[];
  onCellClick: (index: number) => void;
  disabled: boolean;
}
const Board = ({ board, onCellClick, disabled }: BoardProps) => {
  return (
    <div className="board">
      {board.map((cell, index) => (
        <button
          key={index}
          className={`cell ${cell ? 'filled' : ''}`}
          onClick={() => onCellClick(index)}
          disabled={disabled || cell !== null}
        >
          {cell}
        </button>
      ))}
    </div>
  );
};
export default Board;
