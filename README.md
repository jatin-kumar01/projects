# 🚀 SkillBid: Freelance Job Marketplace & Bidding Microservices Platform

[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen)](https://github.com/skillbid/skillbid)
[![Java Version](https://img.shields.io/badge/Java-21-orange)](https://oracle.com/java)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4.2-green)](https://spring.io/projects/spring-boot)
[![Spring Cloud](https://img.shields.io/badge/Spring%20Cloud-2024.0.0-blue)](https://spring.io/projects/spring-cloud)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ed)](https://docker.com)

**SkillBid** is an enterprise-grade, distributed microservices platform designed for freelance talent matching, project job postings, real-time proposal bidding, interactive workspace chat, AI-powered pitch generation, skill gap analysis, and platform admin moderation.

---

## 🏗️ Architecture & Topology

The platform comprises **11 distinct modules and services**:

```text
                               +-----------------------+
                               |   React 19 SPA (80)   |
                               +-----------+-----------+
                                           |
                               +-----------v-----------+
                               | API Gateway (:8080)   |
                               +-----------+-----------+
                                           |
           +-------------------------------+-------------------------------+
           |                               |                               |
+----------v----------+         +----------v----------+         +----------v----------+
|  Auth Service (:8081)|         |Profile Service(:8082)|         |Project Service(:8083)|
|    (auth_db)        |         |    (profile_db)     |         |    (project_db)     |
+---------------------+         +---------------------+         +---------------------+
           |                               |                               |
+----------v----------+         +----------v----------+         +----------v----------+
|Bidding Service(:8084)|         | Chat Service (:8085)|         |  AI Service  (:8086)|
|    (bidding_db)     |         |    (chat_db)        |         |     (ai_db)         |
+---------------------+         +---------------------+         +---------------------+
                                           |
                                +----------v----------+
                                |Admin Service (:8087)|
                                |    (admin_db)       |
                                +---------------------+
```

### Microservice Port Allocations

| Service | Port | Database | Responsibilities |
| :--- | :---: | :--- | :--- |
| **API Gateway** | `:8080` | None | Edge Routing, Global CORS, JWT Signature Verification, Correlation ID Injection |
| **Discovery Server** | `:8761` | None | Netflix Eureka Service Registry & Dynamic Load Balancing |
| **Auth Service** | `:8081` | `auth_db` | Authentication, Registration, JWT Issuance, Refresh Token Rotation & Blacklisting |
| **Profile Service** | `:8082` | `profile_db` | Freelancer & Client Profiles, Portfolio Links, Skill Catalog Graph |
| **Project Service** | `:8083` | `project_db` | Job Postings Catalog, Search & Filtering, Required Skills & Status Lifecycle |
| **Bidding Service** | `:8084` | `bidding_db` | Proposal Bids Submission, Unique Constraint Guard, Winner Acceptance |
| **Chat Service** | `:8085` | `chat_db` | STOMP WebSocket Workspace Chat, In-App Notifications, Star Reviews & Feedback |
| **AI Service** | `:8086` | `ai_db` | AI Proposal Pitch Generator, AI Skill Gap Analysis Engine, Generation Audit Logs |
| **Admin Service** | `:8087` | `admin_db` | Executive Analytics Dashboard, User Moderation Controls, System Audit Trail |
| **React Frontend SPA** | `:80` / `:5173` | None | Modern Dark Mode Glassmorphic Single Page Web Application |

---

## 🛠️ Tech Stack

- **Backend**: Java 21, Spring Boot 3.4.2, Spring Cloud 2024.0.0, Spring Data JPA, Hibernate 6.6, JJWT 0.12.6, Lombok.
- **Frontend**: React 19, Vite, Tailwind CSS v4, Axios, React Router v7, Lucide Icons.
- **Databases & Cache**: PostgreSQL 16 (7 schema isolation), Redis 7 (Token blacklisting & cache manager).
- **Service Mesh & Gateway**: Spring Cloud Gateway, Netflix Eureka Server.
- **Testing Suite**: JUnit 5, Mockito, Spring Test (`@WebMvcTest`, `@DataJpaTest`), H2 In-Memory Database.
- **DevOps & Containers**: Multi-stage Dockerfiles, Docker Compose 3.8.

---

## ⚡ Quick Start with Docker Compose

### Prerequisites
- Docker Desktop & Docker Compose installed
- Maven 3.9+ & Java 21 (optional for local builds)

### 1. Build All Backend JARS
```bash
cd backend
.\mvnw.cmd clean package -DskipTests
```

### 2. Launch Entire Platform
```bash
cd ..
docker-compose up --build -d
```

### 3. Access Platform URLs
- **React Web App**: [http://localhost:80](http://localhost:80) or [http://localhost:5173](http://localhost:5173)
- **API Gateway**: [http://localhost:8080](http://localhost:8080)
- **Eureka Discovery Console**: [http://localhost:8761](http://localhost:8761)
- **OpenAPI Gateway Swagger Docs**: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

---

## 🧪 Running Automated Tests

Run the unit and integration test suite across all 11 modules:

```bash
cd backend
.\mvnw.cmd clean test
```

> **Results**: 47/47 Unit & Integration Tests Passing (`0 Failures, 0 Errors`).

---

## 📄 License
This project is licensed under the MIT License - see the `LICENSE` file for details.
