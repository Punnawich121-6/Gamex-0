import express from 'express';
import pool from '../db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        gr.game_id as id,
        gr.board_size as "boardSize",
        gr.winner,
        gr.is_draw as "isDraw",
        gr.mode,
        gr.created_at as timestamp,
        json_agg(
          json_build_object(
            'index', gm.position,
            'player', gm.player,
            'timestamp', gm.move_timestamp
          ) ORDER BY gm.move_index
        ) FILTER (WHERE gm.id IS NOT NULL) as moves
      FROM game_records gr
      LEFT JOIN game_moves gm ON gr.game_id = gm.game_id
      GROUP BY gr.id, gr.game_id, gr.board_size, gr.winner, gr.is_draw, gr.mode, gr.created_at
      ORDER BY gr.created_at DESC
      LIMIT 100
    `);

    // Convert null moves to empty array
    const games = result.rows.map(game => ({
      ...game,
      moves: game.moves || []
    }));

    res.json(games);
  } catch (err) {
    console.error('Error fetching games:', err);
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// POST /api/games - Save new game
router.post('/', async (req, res) => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const { id, moves, boardSize, winner, isDraw, mode } = req.body;

    // Validate required fields
    if (!id || boardSize === undefined || isDraw === undefined || !mode) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Insert game record
    const gameResult = await client.query(
      `INSERT INTO game_records (game_id, board_size, winner, is_draw, mode)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [id, boardSize, winner, isDraw, mode]
    );

    // Insert all moves
    if (moves && moves.length > 0) {
      for (let i = 0; i < moves.length; i++) {
        const move = moves[i];
        await client.query(
          `INSERT INTO game_moves (game_id, move_index, player, position, move_timestamp)
           VALUES ($1, $2, $3, $4, $5)`,
          [id, i, move.player, move.index, move.timestamp]
        );
      }
    }

    await client.query('COMMIT');

    res.status(201).json({
      success: true,
      game: gameResult.rows[0]
    });

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Error saving game:', err);
    res.status(500).json({ error: 'Failed to save game', details: err.message });
  } finally {
    client.release();
  }
});

// DELETE /api/games - Clear all game history
router.delete('/', async (req, res) => {
  try {
    await pool.query('DELETE FROM game_records');
    res.json({ success: true, message: 'All game history cleared' });
  } catch (err) {
    console.error('Error clearing history:', err);
    res.status(500).json({ error: 'Failed to clear history', details: err.message });
  }
});

// DELETE /api/games/:gameId - Delete single game
router.delete('/:gameId', async (req, res) => {
  try {
    const { gameId } = req.params;
    const result = await pool.query(
      'DELETE FROM game_records WHERE game_id = $1',
      [gameId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Game not found' });
    }

    res.json({ success: true, message: 'Game deleted' });
  } catch (err) {
    console.error('Error deleting game:', err);
    res.status(500).json({ error: 'Failed to delete game', details: err.message });
  }
});

export default router;
