-- Database Initialization Script for profile_db
CREATE DATABASE profile_db;
GRANT ALL PRIVILEGES ON DATABASE profile_db TO skillbid_user;

\c profile_db

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Freelancer Profiles Table
CREATE TABLE IF NOT EXISTS freelancer_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE,
    title VARCHAR(150) NOT NULL,
    bio TEXT,
    hourly_rate NUMERIC(10, 2) DEFAULT 0.00,
    experience_years INT DEFAULT 0,
    github_url VARCHAR(255),
    linkedin_url VARCHAR(255),
    website_url VARCHAR(255),
    location VARCHAR(100),
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Client Profiles Table
CREATE TABLE IF NOT EXISTS client_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE,
    company_name VARCHAR(150) NOT NULL,
    company_website VARCHAR(255),
    description TEXT,
    industry VARCHAR(100),
    company_size VARCHAR(50),
    location VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Skills Table (Standardized Catalog)
CREATE TABLE IF NOT EXISTS skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Freelancer Skills Join Table
CREATE TABLE IF NOT EXISTS freelancer_skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES freelancer_profiles(id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    proficiency VARCHAR(20) NOT NULL CHECK (proficiency IN ('BEGINNER', 'INTERMEDIATE', 'EXPERT')),
    years_experience INT DEFAULT 1,
    CONSTRAINT uk_profile_skill UNIQUE (profile_id, skill_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_freelancer_user_id ON freelancer_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_client_user_id ON client_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_skills_name ON skills(name);
CREATE INDEX IF NOT EXISTS idx_freelancer_skills_profile ON freelancer_skills(profile_id);

-- Seed Initial Standardized Skills
INSERT INTO skills (name, category) VALUES 
('Java', 'Backend'),
('Spring Boot', 'Backend'),
('React', 'Frontend'),
('TypeScript', 'Frontend'),
('PostgreSQL', 'Database'),
('Redis', 'Caching'),
('Docker', 'DevOps'),
('Python', 'AI/Data')
ON CONFLICT (name) DO NOTHING;
