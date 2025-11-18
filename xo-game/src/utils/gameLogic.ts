// Algorithm ตรวจสอบผู้ชนะ

export const checkWinner = (board: (string | null)[]): string | null => {
  // รูปแบบการชนะทั้งหมด
  const winPatterns = [
    [0, 1, 2], // แถวบน
    [3, 4, 5], // แถวกลาง
    [6, 7, 8], // แถวล่าง
    [0, 3, 6], // คอลัมน์ซ้าย
    [1, 4, 7], // คอลัมน์กลาง
    [2, 5, 8], // คอลัมน์ขวา
    [0, 4, 8], // เฉียงซ้ายไปขวา
    [2, 4, 6], // เฉียงขวาไปซ้าย
  ];

  // ตรวจสอบทุกรูปแบบ
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]; // คืนค่า 'X' หรือ 'O'
    }
  }

  return null; // ยังไม่มีผู้ชนะ
};

export const checkDraw = (board: (string | null)[]): boolean => {
  return board.every(cell => cell !== null) && checkWinner(board) === null;
};
