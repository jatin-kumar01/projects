-- Database Initialization Script for ai_db
CREATE DATABASE ai_db;
GRANT ALL PRIVILEGES ON DATABASE ai_db TO skillbid_user;

\c ai_db

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- AI Generations Audit Table
CREATE TABLE IF NOT EXISTS ai_generations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    feature_type VARCHAR(50) NOT NULL,
    input_prompt TEXT NOT NULL,
    generated_output TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_ai_generations_user ON ai_generations(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_generations_feature ON ai_generations(feature_type);
