
---
### `3_DDD.md`
```markdown
# 🗄️ Database Design Document (DDD) - SkillBid (v4.1)

## 1. Schema Isolation Philosophy
Each microservice owns a dedicated, isolated PostgreSQL database. Foreign key relationships across service boundaries are logically referenced by immutable UUIDs (`user_id`, `project_id`).

---

## 2. Entity-Relationship (ER) Schemas

### 2.1 Identity Schema (`auth_db`)

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL, -- 'ROLE_CLIENT', 'ROLE_FREELANCER', 'ROLE_ADMIN'
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);

2.2 Profile Schema (profile_db)
SQL
CREATE TABLE profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL, -- Logical Reference to auth_db.users.id
    full_name VARCHAR(150) NOT NULL,
    bio TEXT,
    hourly_rate NUMERIC(10, 2),
    avatar_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE skills (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE user_skills (
    user_id UUID NOT NULL,
    skill_id BIGINT NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    proficiency_level VARCHAR(50) DEFAULT 'INTERMEDIATE',
    PRIMARY KEY (user_id, skill_id)
);

CREATE TABLE portfolios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    title VARCHAR(200) NOT NULL,
    project_url VARCHAR(500),
    description TEXT
);

CREATE INDEX idx_profiles_user_id ON profiles(user_id);
2.3 Marketplace Schema (bidding_db)
SQL
CREATE TABLE project_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID NOT NULL, -- Logical Reference to auth_db.users.id
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    min_budget NUMERIC(12, 2) NOT NULL,
    max_budget NUMERIC(12, 2) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE', -- 'DRAFT', 'ACTIVE', 'ASSIGNED', 'COMPLETED', 'CLOSED'
    max_bids_allowed INT DEFAULT 50,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE project_skills (
    project_id UUID NOT NULL REFERENCES project_posts(id) ON DELETE CASCADE,
    skill_name VARCHAR(100) NOT NULL,
    PRIMARY KEY (project_id, skill_name)
);

CREATE TABLE proposals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES project_posts(id) ON DELETE CASCADE,
    freelancer_id UUID NOT NULL, -- Logical Reference to auth_db.users.id
    bid_amount NUMERIC(12, 2) NOT NULL,
    delivery_days INT NOT NULL,
    cover_letter TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'SUBMITTED', -- 'SUBMITTED', 'ACCEPTED', 'REJECTED'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_project_freelancer_bid UNIQUE(project_id, freelancer_id)
);

-- Indexing Strategy
CREATE INDEX idx_projects_status_budget ON project_posts (status, min_budget, max_budget) WHERE status = 'ACTIVE';
CREATE INDEX idx_projects_cursor_pagination ON project_posts (created_at DESC, id DESC);
CREATE INDEX idx_proposals_project_freelancer ON proposals (project_id, freelancer_id);