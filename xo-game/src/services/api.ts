// API Service สำหรับเชื่อมต่อกับ Backend

const API_BASE_URL = 'http://localhost:5000/api';

export interface Move {
  index: number;
  player: 'X' | 'O';
  timestamp: number;
}

export interface GameRecord {
  id: number;
  moves: Move[];
  boardSize: number;
  winner: string | null;
  isDraw: boolean;
  timestamp: Date;
  mode: string;
}

// GET: ดึงประวัติเกมทั้งหมด
export const fetchGameHistory = async (): Promise<GameRecord[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/games`);
    if (!response.ok) {
      throw new Error('Failed to fetch game history');
    }
    const data = await response.json();

    return data.map((game: any) => ({
      ...game,
      timestamp: new Date(game.timestamp),
    }));
  } catch (error) {
    console.error('Error fetching game history:', error);
    return [];
  }
};

export const saveGame = async (game: GameRecord): Promise<void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/games`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(game),
    });

    if (!response.ok) {
      throw new Error('Failed to save game');
    }
  } catch (error) {
    console.error('Error saving game:', error);
    throw error;
  }
};

export const clearAllHistory = async (): Promise<void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/games`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to clear history');
    }
  } catch (error) {
    console.error('Error clearing history:', error);
    throw error;
  }
};

// DELETE: ลบเกมเดียว
export const deleteGame = async (gameId: number): Promise<void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/games/${gameId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete game');
    }
  } catch (error) {
    console.error('Error deleting game:', error);
    throw error;
  }
};
