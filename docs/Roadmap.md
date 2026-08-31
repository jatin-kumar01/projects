---

### `5_ROADMAP.md`
```markdown
# 🗓️ Master Development Roadmap - SkillBid (v4.1)

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ SPRINT 1: ARCHITECTURE CORE & SHARED INFRASTRUCTURE                         │
│ Parent POM • skillbid-common • Eureka Discovery • Spring Cloud Gateway      │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
┌──────────────────────────────────────▼──────────────────────────────────────┐
│ SPRINT 2: AUTHENTICATION & PROFILE MICROSERVICES                            │
│ BCrypt Security • JWT Issuance & Refresh Rotation • Profile & Skill Graph   │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
┌──────────────────────────────────────▼──────────────────────────────────────┐
│ SPRINT 3: MARKETPLACE & HIGH-CONCURRENCY BIDDING ENGINE                     │
│ Project CRUD • Cursor Pagination • Redis Lua Atomic Bids • Async DB Persist │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
┌──────────────────────────────────────▼──────────────────────────────────────┐
│ SPRINT 4: WEBSOCKET CHAT & AI PROPOSAL SYNTHESIS                            │
│ Spring WebSockets STOMP • Chat Persistence • AI Cover Letter Synthesis      │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
┌──────────────────────────────────────▼──────────────────────────────────────┐
│ SPRINT 5: REACT SPA FRONTEND & DOCKER COMPOSE DEPLOYMENT                    │
│ React (JSX) + Tailwind UI • Axios Interceptors • Docker Compose Environment │
└─────────────────────────────────────────────────────────────────────────────┘