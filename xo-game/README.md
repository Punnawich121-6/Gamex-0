# เกม XO (Tic-Tac-Toe)

เกม Tic-Tac-Toe  รองรับการปรับขนาดกระดานแบบ n x n ระบบรีเพลย์ และบันทึกประวัติเกมด้วย PostgreSQL

## ฟีเจอร์

- ปรับขนาดกระดานได้แบบไดนามิก (3x3 ถึง 100x100)
- โหมดเกมหลากหลาย: ผู้เล่น vs ผู้เล่น, ผู้เล่น vs AI
- ระบบรีเพลย์เกม
- บันทึกประวัติเกมถาวรด้วยฐานข้อมูล PostgreSQL

### Frontend 
- React 19.2 กับ TypeScript
- Vite (เครื่องมือ build)
- CSS

### Backend
- Node.js กับ Express 
- ฐานข้อมูล PostgreSQL

## สิ่งที่ต้องติดตั้งก่อน

ก่อนเริ่มต้น โปรดตรวจสอบว่าคุณได้ติดตั้งสิ่งต่อไปนี้แล้ว:
- Node.js 
- npm 
- PostgreSQL
## การติดตั้ง
### 1. โคลนหรือดาวน์โหลดโปรเจค
```bash
cd c:\Users\bossz\Desktop\Digio\xo-game
```

### 2. ติดตั้ง Dependencies

```bash
npm install
```

คำสั่งนี้จะติดตั้งแพ็คเกจที่จำเป็นทั้งหมดสำหรับทั้ง frontend และ backend

### 3. ตั้งค่าฐานข้อมูล

#### วิธีที่ 1: ใช้ pgAdmin (แบบ GUI)

1. เปิดโปรแกรม pgAdmin
2. คลิกขวาที่ "Databases" แล้วเลือก "Create > Database"
3. ใส่ชื่อฐานข้อมูล: `xo_game_db`
4. คลิก "Save"
5. คลิกขวาที่ฐานข้อมูลที่สร้างใหม่ แล้วเลือก "Query Tool"
6. คัดลอกและวางเนื้อหาจากไฟล์ `database.sql`
7. คลิก "Execute" (F5) เพื่อสร้างตาราง

#### วิธีที่ 2: ใช้ Command Line
```bash
# เข้าสู่ระบบ PostgreSQL
psql -U postgres

# สร้างฐานข้อมูล
CREATE DATABASE xo_game_db;

# เชื่อมต่อกับฐานข้อมูล
\c xo_game_db

# รันไฟล์ schema
\i database.sql

# ออกจาก psql
\q
```

### 4. ตั้งค่า Environment

สร้างไฟล์ `.env` ในโฟลเดอร์ `xo-game` โดยมีเนื้อหาดังนี้:

```env
DB_USER=postgres
DB_PASSWORD=รหัสผ่านของคุณ
DB_HOST=localhost
DB_PORT=5432
DB_NAME=xo_game_db
PORT=5000
```

เปลี่ยน `รหัสผ่านของคุณ` เป็นรหัสผ่าน PostgreSQL จริงของคุณ

## วิธีการรันโปรแกรม

### เริ่มทั้ง Frontend และ Backend

```bash
npm run dev
```

คำสั่งเดียวนี้จะเริ่มการทำงานของ:
- Frontend (Vite dev server) ที่ `http://localhost:5173`
- Backend (Express API server) ที่ `http://localhost:5000`

คุณจะเห็น output แบบนี้:

```
[FRONTEND] VITE v5.x.x ready in xxx ms
[FRONTEND] Local: http://localhost:5173/
[BACKEND] ==================================================
[BACKEND] Server running on http://localhost:5000
[BACKEND] API endpoint: http://localhost:5000/api/games
[BACKEND] Health check: http://localhost:5000/api/health
[BACKEND] ==================================================
[BACKEND] Connected to PostgreSQL database
```

## การออกแบบและ Algorithm
โปรแกรมออกแบบแบบ **Client-Server Architecture** แยกเป็น 3 ชั้น:

```
┌─────────────────────────────────────────┐
│          Frontend (React)               │
│  - UI Components                        │
│  - Game State Management                │
│  - Replay System                        │
└─────────────┬───────────────────────────┘
              │ API
┌─────────────▼───────────────────────────┐
│       Backend (Express.js)              │
│  - API Routes                           │
│  - Business Logic                       │
│  - Database Connection Pool             │
└─────────────┬───────────────────────────┘
              │ SQL Queries
┌─────────────▼───────────────────────────┐
│     Database (PostgreSQL)               │
│  - game_records (ข้อมูลเกม)            │
│  - game_moves (ประวัติการเดิน)         │
└─────────────────────────────────────────┘
```

### Algorithm หลักที่ใช้

#### 1. Algorithm การตรวจสอบการชนะ (Win Detection)

ใช้ **Pattern Matching Algorithm** โดยสร้าง pattern ทั้งหมดที่เป็นไปได้แบบไดนามิกตามขนาดกระดาน N×N

**ขั้นตอน:**
1. สร้าง win patterns ทั้งหมด:
   - แถวแนวนอน (N patterns)
   - คอลัมน์แนวตั้ง (N patterns)
   - เส้นทแยงมุม (2 patterns)
2. ตรวจสอบทุก pattern ว่ามีช่องที่ถูกครองโดยผู้เล่นเดียวกันหรือไม่
3. ถ้ามี pattern ใดครบทั้งหมด ผู้เล่นนั้นชนะ

**ตัวอย่างการสร้าง pattern สำหรับกระดาน 3×3:**
```
แถว 1: [0, 1, 2]
แถว 2: [3, 4, 5]
แถว 3: [6, 7, 8]
คอลัมน์ 1: [0, 3, 6]
คอลัมน์ 2: [1, 4, 7]
คอลัมน์ 3: [2, 5, 8]
ทแยง 1: [0, 4, 8]
ทแยง 2: [2, 4, 6]
```

**Time Complexity:** O(N²) - ต้องตรวจสอบ 2N+2 patterns แต่ละ pattern มี N ช่อง

#### 2. Algorithm การคำนวณขนาด Cell แบบ Responsive

ใช้ **Adaptive Sizing Algorithm** เพื่อปรับขนาดกระดานให้พอดีกับหน้าจอ

**ขั้นตอน:**
1. คำนวณพื้นที่ใช้งานได้สูงสุด (60% ของ viewport height และ 50% ของ viewport width)
2. เลือกค่าที่เล็กกว่าเพื่อให้กระดานเป็นสี่เหลี่ยมจัตุรัส
3. คำนวณขนาด cell = (พื้นที่ทั้งหมด - ระยะห่าง) / จำนวนช่อง
4. จำกัดขนาด cell ระหว่าง 12px ถึง 100px

**Formula:**
```
cellSize = floor((maxBoardSize - (N+1) × gap) / N)
cellSize = max(12, min(100, cellSize))
```

#### 3. Algorithm ระบบ Replay

ใช้ **State Snapshot Pattern** โดยเก็บทุกการเดินไว้ใน array

**โครงสร้างข้อมูล:**
```typescript
interface Move {
  index: number;      // ตำแหน่งบนกระดาน
  player: 'X' | 'O'; // ผู้เล่นที่วางหมาก
  timestamp: number;  // เวลาที่วาง
}
```

**การทำงาน:**
- **บันทึก:** เก็บทุก move ตามลำดับใน array 
- **เล่นซ้ำ:** สร้างกระดานใหม่และใส่ move ทีละตาตามลำดับ 
- **Seek:** สร้างกระดานโดยเล่น move ตั้งแต่ตาที่ 0 ถึงตาที่ต้องการ 
- **Auto-play:** ใช้ setInterval เพิ่ม currentMove ทีละ 1 ทุก 500ms

#### 4. Database Design Pattern

ใช้ **Master-Detail Pattern** แยกข้อมูลเป็น 2 ตาราง:

**game_records (Master):**
- เก็บข้อมูลสรุปเกม (ผู้ชนะ, โหมด, ขนาดกระดาน)
- 1 record = 1 เกม

**game_moves (Detail):**
- เก็บรายละเอียดทุกการเดิน
- N records = N moves ใน 1 เกม
- Foreign Key → game_records (ON DELETE CASCADE)


**Query Pattern:**
```sql
SELECT gr.*, json_agg(gm.* ORDER BY gm.move_index) as moves
FROM game_records gr
LEFT JOIN game_moves gm ON gr.game_id = gm.game_id
GROUP BY gr.id
ORDER BY gr.created_at DESC
```

### Flow การทำงานของโปรแกรม

```
1. ผู้ใช้เลือกโหมดและขนาดกระดาน
   ↓
2. สร้าง game state ใหม่ (board = [null × N²])
   ↓
3. ผู้เล่นคลิกช่อง → อัปเดต board[index] = player
   ↓
4. เรียก checkWinner(board, size)
   ├─ ถ้าชนะ → แสดงผู้ชนะ
   ├─ ถ้าเสมอ → แสดงเสมอ
   └─ ยังไม่จบ → สลับผู้เล่น
   ↓
5. เกมจบ → POST /api/games (บันทึกลง database)
   ↓
6. ผู้ใช้คลิกดู history → GET /api/games
   ↓
7. ผู้ใช้คลิกดู replay → โหลด moves → เล่นซ้ำ
```

## วิธีการเล่น

1. เปิดเบราว์เซอร์และไปที่ `http://localhost:5173`
2. เลือกโหมดเกม (ผู้เล่น vs ผู้เล่น หรือ ผู้เล่น vs AI)
3. เลือกขนาดกระดาน (3x3, 4x4, 5x5 หรือกำหนดขนาดเอง)
4. คลิกที่ช่องเพื่อวางเครื่องหมาย
5. เกมจะตรวจจับเงื่อนไขการชนะและเสมอโดยอัตโนมัติ
6. ดูประวัติเกมที่แถบด้านขวา
7. คลิกที่เกมในอดีตเพื่อดูรีเพลย์

## การควบคุมการรีเพลย์

เมื่อดูรีเพลย์:

- `|<<` - รีเซ็ตไปที่จุดเริ่มต้น
- `<<` - ถอยหลังหนึ่งตา
- `▶` - เล่นอัตโนมัติ
- `||` - หยุดชั่วคราว
- `>>` - เดินหน้าหนึ่งตา
- `>>|` - ข้ามไปตาสุดท้าย
- Progress bar - คลิกที่ไหนก็ได้เพื่อข้ามไปตานั้น
- Exit - กลับไปเล่นเกมปกติ

## API Endpoints

Backend มี REST API endpoints ดังนี้:

### GET /api/games
ดึงประวัติเกมทั้งหมด (จำกัด 100 เกมล่าสุด)

**Response:**
```json
[
  {
    "id": 1,
    "boardSize": 3,
    "winner": "X",
    "isDraw": false,
    "mode": "pvp",
    "timestamp": "2025-01-19T10:30:00.000Z",
    "moves": [
      {
        "index": 0,
        "player": "X",
        "timestamp": 1234567890
      }
    ]
  }
]
```
## การสนับสนุน

หากมีปัญหาหรือคำถาม โปรดตรวจสอบ:
1. ตรวจสอบว่าติดตั้ง dependencies ครบถ้วนแล้ว
2. ตรวจสอบว่า PostgreSQL กำลังทำงานและเข้าถึงได้
3. ตรวจสอบการตั้งค่าในไฟล์ `.env`
4. ตรวจสอบ browser console หาข้อผิดพลาด
