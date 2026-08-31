📘 Document 1: Software Requirements Specification (SRS)
1. Introduction
   1.1 Purpose
   The purpose of this document is to define the complete functional, non-functional, security, and interface requirements for SkillBid, an enterprise-grade freelance marketplace platform. SkillBid is designed with a multi-tenant microservices architecture to provide transparent project posting, high-concurrency bidding, role-based access control, real-time communication, and AI-driven skill matching.

1.2 Scope
SkillBid provides a digital marketplace connecting Clients (job posters) and Freelancers (service providers), overseen by Admins.

Key capabilities include:

Multi-role authentication with JWT tokens and refresh token rotation.

Flexible profile management with technical skill matrices.

Marketplace engine supporting project creation, filtering, and high-concurrency atomic bid placement using single-node Redis Lua scripts.

Simulated escrow-based milestone financial lifecycle.

WebSocket-powered real-time project chat messaging.

Asynchronous AI proposal cover letter synthesis and candidate skill matching.

1.3 Target Audience
Software Engineers & Architects: For implementation, code structure, and testing guidance.

Technical Interviewers & Reviewers: For evaluating architectural rigor, Clean Architecture compliance, and non-functional guarantees.

2. Overall Description
   2.1 Product Perspective
   SkillBid operates as a decoupled microservices platform exposed through an API Gateway (Spring Cloud Gateway) and coordinated via a Service Discovery Server (Netflix Eureka). Each microservice owns its domain data model and isolates its persistence layer using PostgreSQL and Redis.
   [ React SPA Frontend ]
   │ (HTTP / WSS)
   ▼
   [ API Gateway :8080 ] ──(Eureka Service Lookup)──► [ Netflix Eureka :8761 ]
   │
   ├──► [ auth-service :8081 ] ──────► PostgreSQL (auth_db)
   ├──► [ profile-service :8082 ] ───► PostgreSQL (profile_db)
   ├──► [ bidding-service :8083 ] ───► PostgreSQL (bidding_db) + Redis (Single Node)
   └──► [ chat-service :8084 ] ──────► PostgreSQL (chat_db)

2.2 User Classes & RolesROLE_CLIENT: Creates project posts, defines budgets and skills, reviews incoming proposals, hires freelancers, funds milestone escrows, and leaves ratings.ROLE_FREELANCER: Sets up portfolio profiles, browses/searches active projects, places atomic bids, uses AI proposal tools, submits work, and receives payments.ROLE_ADMIN: Moderates job postings, manages user suspensions, monitors platform traffic, and inspects system health via Spring Boot Actuator.3. Functional Requirements (FR)Module 1: Authentication & Authorization (skillbid-auth-service)FR-AUTH-01 (Registration): System shall allow users to register as CLIENT or FREELANCER using a valid email, full name, and hashed password.FR-AUTH-02 (Authentication): System shall authenticate users via BCrypt password verification and issue an asymmetric/signed Access JWT ($15\text{ min}$ validity) along with a hashed Refresh Token ($7\text{ days}$ validity).FR-AUTH-03 (Token Refresh): System shall issue a new Access JWT upon receiving a valid, unexpired Refresh Token and revoke old refresh tokens upon rotation.FR-AUTH-04 (Role Enforcement): System shall enforce Method-Level Security (@PreAuthorize) based on JWT claims (ROLE_CLIENT, ROLE_FREELANCER, ROLE_ADMIN).Module 2: Profile & Skill Matrix (skillbid-profile-service)FR-PROF-01 (Profile Management): System shall allow users to view, create, and update professional bios, hourly rates, avatars, and portfolio links.FR-PROF-02 (Skill Graph): System shall allow freelancers to tag their profiles with technical skills and proficiency levels.FR-PROF-03 (File Handling): System shall process multipart uploads for user avatars and resume PDFs with strict MIME-type and size validation ($< 5\text{MB}$).Module 3: Marketplace & High-Concurrency Bidding (skillbid-bidding-service)FR-BID-01 (Project Lifecycle): Clients shall create projects moving through states: DRAFT $\rightarrow$ ACTIVE $\rightarrow$ ASSIGNED $\rightarrow$ IN_PROGRESS $\rightarrow$ COMPLETED $\rightarrow$ CLOSED.FR-BID-02 (Multi-Attribute Search): System shall support dynamic multi-attribute project search with filtering by budget range, skills, status, and offset/cursor pagination.FR-BID-03 (Atomic Bidding): System shall execute atomic bid placement using Redis Lua Scripting to guarantee zero race conditions and zero over-bidding under concurrent access.FR-BID-04 (Database Sync): After successful atomic Redis reservation, bids shall be persisted asynchronously (@Async) to PostgreSQL.Module 4: Real-Time Chat & Messaging (skillbid-chat-service)FR-CHAT-01 (WebSocket Channeling): System shall establish bi-directional WebSocket connections using STOMP over SockJS for active project channels.FR-CHAT-02 (Message Persistence): System shall persist chat history in PostgreSQL and deliver unread message count badges to active users.Module 5: Escrow Payment Simulation (skillbid-escrow-service)FR-ESC-01 (Milestone Funding): System shall lock simulated funds into an escrow account when a client accepts a freelancer's bid.FR-ESC-02 (Release Mechanics): System shall transfer escrow funds to the freelancer's wallet balance upon client approval of completed project deliverables.Module 6: AI Intelligence Engine (skillbid-ai-service)FR-AI-01 (Proposal Synthesis): System shall asynchronously generate AI-crafted proposal cover letters tailored to project scope requirements.FR-AI-02 (Candidate Matching): System shall compute similarity scores between freelancer skill matrices and project requirements using Jaccard/Cosine algorithm logic.
ID,Category,Target Metric Baseline,Architectural Mechanism
NFR-01,Latency,p95<200 ms for read endpoints,Read-Through Redis Caching
NFR-02,Concurrency,High concurrent throughput without state corruption,In-Memory Atomic Redis Lua Execution Engine
NFR-03,Availability,99.9% Uptime target,Independent Microservice Deployment & Gateway Isolation
NFR-04,Security,OWASP Top 10 Compliance,"Stateless JWTs, BCrypt (Work Factor 12), Parameterized JPA Queries"
NFR-05,Maintainability,Clean Architecture & >80% Test Coverage,"Layered separation (Domain, Application, Infrastructure), JUnit 5, Mockito"

5. System Interfaces & External Protocols
   [ HTTPS / REST ] ──► [ API Gateway :8080 ]
   │
   ┌───────────────────┬─────────────────┼───────────────────┐
   ▼                   ▼                 ▼                   ▼
   [ HTTP / JSON ]     [ HTTP / JSON ]   [ HTTP / JSON ]    [ WSS / STOMP ]
   Auth Service        Profile Service   Bidding Service    Chat Service


Client-to-Gateway Protocol: HTTPS / REST JSON and WSS (WebSocket Secure).

Service-to-Service Protocol: Synchronous REST (WebClient / RestTemplate) for direct inter-service requests and Spring @EventListener with @Async for non-blocking local tasks.

API Standardization Envelope: Every REST response must strictly wrap payloads inside the ApiResponse<T> object:

{
"success": true,
"message": "Operation completed successfully.",
"data": { ... },
"errors": null,
"timestamp": "2026-08-02T14:12:57Z"
}