
-- Table: game_records 
CREATE TABLE IF NOT EXISTS game_records (
    id SERIAL PRIMARY KEY,
    game_id BIGINT NOT NULL UNIQUE,
    board_size INTEGER NOT NULL,
    winner VARCHAR(1),
    is_draw BOOLEAN NOT NULL DEFAULT FALSE,
    mode VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: game_moves 
CREATE TABLE IF NOT EXISTS game_moves (
    id SERIAL PRIMARY KEY,
    game_id BIGINT NOT NULL,
    move_index INTEGER NOT NULL,
    player VARCHAR(1) NOT NULL,
    position INTEGER NOT NULL,
    move_timestamp BIGINT NOT NULL,
    FOREIGN KEY (game_id) REFERENCES game_records(game_id) ON DELETE CASCADE
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_game_records_created_at ON game_records(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_game_moves_game_id ON game_moves(game_id);

-- View: Full game history with move count
CREATE OR REPLACE VIEW game_history_view AS
SELECT
    gr.id,
    gr.game_id,
    gr.board_size,
    gr.winner,
    gr.is_draw,
    gr.mode,
    gr.created_at,
    COUNT(gm.id) as total_moves
FROM game_records gr
LEFT JOIN game_moves gm ON gr.game_id = gm.game_id
GROUP BY gr.id, gr.game_id, gr.board_size, gr.winner, gr.is_draw, gr.mode, gr.created_at
ORDER BY gr.created_at DESC;

-- Success message
SELECT 'Database schema created successfully!' as message;