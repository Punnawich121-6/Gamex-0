// API server + SQLite
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Database setup
const db = new sqlite3.Database('./game.db');

// Routes จะถูกเพิ่มที่นี่

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
