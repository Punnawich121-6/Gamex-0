# เกม XO (Tic-Tac-Toe)

เกม Tic-Tac-Toe ที่ทันสมัยและมีฟีเจอร์ครบครัน รองรับการปรับขนาดกระดานแบบ nxn ระบบรีเพลย์ และบันทึกประวัติเกมด้วย PostgreSQL

## ฟีเจอร์

- ปรับขนาดกระดานได้แบบไดนามิก (3x3 ถึง 100x100)
- โหมดเกมหลากหลาย: ผู้เล่น vs ผู้เล่น, ผู้เล่น vs AI
- ระบบรีเพลย์เกมพร้อมควบคุมไทม์ไลน์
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
