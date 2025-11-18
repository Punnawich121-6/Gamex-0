// TypeScript types

export interface Player {
  id: string;
  symbol: 'X' | 'O';
}

export interface GameState {
  board: string[];
  currentPlayer: Player;
  winner: string | null;
  isDraw: boolean;
}

export interface GameHistory {
  id: string;
  moves: string[];
  winner: string | null;
  timestamp: Date;
}
