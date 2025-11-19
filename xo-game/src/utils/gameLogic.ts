
export const checkWinner = (board: (string | null)[], size: number = 3): string | null => {
  const winPatterns: number[][] = [];

  for (let row = 0; row < size; row++) {
    const pattern: number[] = [];
    for (let col = 0; col < size; col++) {
      pattern.push(row * size + col);
    }
    winPatterns.push(pattern);
  }

  for (let col = 0; col < size; col++) {
    const pattern: number[] = [];
    for (let row = 0; row < size; row++) {
      pattern.push(row * size + col);
    }
    winPatterns.push(pattern);
  }

  const diagonal1: number[] = [];
  for (let i = 0; i < size; i++) {
    diagonal1.push(i * size + i);
  }
  winPatterns.push(diagonal1);

  const diagonal2: number[] = [];
  for (let i = 0; i < size; i++) {
    diagonal2.push(i * size + (size - 1 - i));
  }
  winPatterns.push(diagonal2);

  for (const pattern of winPatterns) {
    const firstCell = board[pattern[0]];
    if (firstCell && pattern.every(index => board[index] === firstCell)) {
      return firstCell;
    }
  }

  return null;
};

export const checkDraw = (board: (string | null)[], size: number = 3): boolean => {
  return board.every(cell => cell !== null) && checkWinner(board, size) === null;
};
