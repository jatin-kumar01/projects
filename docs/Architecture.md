---

### `2_SAD.md`
```markdown
# 🏗️ Software Architecture Document (SAD) - SkillBid (v4.1)

## 1. Architectural Goals & Constraints
* **Decoupled Architecture:** Shared-nothing microservices with dedicated PostgreSQL database schemas per service.
* **Tech Stack Lock:** Java 21, Spring Boot 3.4+, Spring Security, JWT, Spring Data JPA, PostgreSQL, Redis (Single Node), Spring Cloud Gateway, Netflix Eureka, React (JSX), Tailwind CSS.
* **No Advanced Heavy Infrastructure (Phase 1/2 Constraint):** Exclude Kafka, Kubernetes, Zipkin, ELK, Prometheus/Grafana to ensure 100% mastery and clear interview explainability.

---

## 2. High-Level Architecture Topology

```text
                       [ React (JSX) + Tailwind SPA Frontend ]
                                          │
                                   (HTTP/REST & WSS)
                                          │
                                          ▼
                      [ API Gateway (Spring Cloud Gateway :8080) ]
                                          │
             ┌────────────────────────────┼────────────────────────────┐
             ▼                            ▼                            ▼
  [ Auth Service :8081 ]       [ Profile Service :8082 ]   [ Bidding Service :8083 ]
   ├── PostgreSQL (auth_db)     ├── PostgreSQL (profile_db) ├── PostgreSQL (bidding_db)
   └── Redis Token Store        └── File Storage            └── Redis Atomic Bidding Engine
                                                                       │
                                                         ┌─────────────┴─────────────┐
                                                         ▼                           ▼
                                              [ Chat Service :8084 ]       [ AI Service :8085 ]
                                               └── PostgreSQL (chat_db)     └── Open AI / Prompt Engine

Microservice Name,Port,Primary Responsibility,Data Store
skillbid-discovery,8761,Netflix Eureka Service Registry,In-Memory Registry
skillbid-gateway,8080,"Edge routing, CORS, Rate Limiting, Correlation ID Injection",Redis (Single Node)
skillbid-auth-service,8081,"User registration, credential checks, JWT & Refresh Token rotation",PostgreSQL (auth_db) + Redis
skillbid-profile-service,8082,"Freelancer profiles, portfolio, skill graph, file uploads",PostgreSQL (profile_db)
skillbid-bidding-service,8083,"Project lifecycle, multi-attribute search, atomic Redis bidding",PostgreSQL (bidding_db) + Redis
skillbid-chat-service,8084,"Real-time WebSocket channels, chat persistence, unread counters",PostgreSQL (chat_db)
skillbid-ai-service,8085,"AI cover letter generation, skill recommendation engine",In-Memory Processing

4. Key Design Patterns Applied
4.1 Asymmetric Edge JWT Validation Pattern
The API Gateway decodes and validates incoming JWT signatures at the edge. Verified claims (X-User-Id, X-User-Role, X-User-Email) are forwarded down to downstream services via HTTP headers, eliminating redundant token parsing in every backend service.

Plaintext
[ Request + Bearer Token ] ──► [ API Gateway ] ──( Validate Signature )
                                     │
                                     ├── Direct Pass-through Headers ──► [ X-User-Id: 10293 ]
                                     └── [ Downstream Microservice ] ──► [ X-User-Role: ROLE

4.2 Atomic Redis Lua Scripting Bidding Pattern
To eliminate race conditions and database locks during high-concurrency bid submissions, the bidding service delegates stock/seat reservation to single-node Redis running an atomic Lua script:

Lua
-- Atomic Lua Script Execution in Redis
local key = KEYS[1]
local max_bids = tonumber(ARGV[1])
local current_bids = tonumber(redis.call('get', key) or "0")

if current_bids < max_bids then
    redis.call('incr', key)
    return 1 -- Success Reservation
else
    return 0 -- Rejected (Limit Reached)
end
4.3 Correlation ID Log Tracing Pattern
A global filter (CorrelationIdFilter) at the Gateway intercepts incoming requests, checks for an X-Correlation-ID header (generating a UUID if missing), and injects it into Logback MDC. All log messages across services for a given request share the exact same trace ID.