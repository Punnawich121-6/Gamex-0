<div align="center">

# ❌⭕ XO Game — Scalable Tic-Tac-Toe

**Tic-Tac-Toe on any board size from 3×3 to 100×100, with an AI opponent, game replay, and persistent match history.**

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

</div>

---

## 📸 Screenshots

| Mode Select | Single Player |
|---|---|
| ![Mode select](output/Modeplay.png) | ![Single player](output/GamePlaySinglePlayer.png) |

| Multiplayer | Custom Board |
|---|---|
| ![Multiplayer](output/GamePlayMultiPlayer.png) | ![Custom board](output/CustomBoard.png) |

## ✨ Features

- Dynamic board size from 3×3 up to 100×100
- Player vs Player and Player vs AI modes
- Move-by-move game replay
- Match history stored in PostgreSQL via a REST API

## 🚀 Getting Started

```bash
cd xo-game
npm install
psql -U postgres -c "CREATE DATABASE xo_game_db;"
psql -U postgres -d xo_game_db -f database.sql
npm run dev        # starts Vite frontend + Express backend together
```

See [`xo-game/README.md`](xo-game/README.md) for the full setup guide (Thai).
