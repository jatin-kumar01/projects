---
### `README.md`
```markdown
# 🚀 SkillBid: Enterprise Freelance Marketplace

SkillBid is a high-performance, microservices-based freelance marketplace built with **Java 21**, **Spring Boot 3.x**, **PostgreSQL**, **Redis**, and **React (JSX)**. It features high-concurrency atomic bidding via Redis Lua scripts, decoupled service discovery, edge JWT authentication, real-time WebSocket communication, and AI proposal synthesis.

---

## 🛠️ Tech Stack & Key Technologies

* **Backend Framework:** Java 21 (LTS), Spring Boot 3.4.2, Spring Cloud Gateway, Netflix Eureka
* **Security:** Spring Security, Asymmetric JWT (RS256), BCrypt Work Factor 12
* **Persistence & Caching:** PostgreSQL 17+, Single-Node Redis 7.2+ (Atomic Lua Execution)
* **Frontend Stack:** React (JSX), Tailwind CSS, Axios Interceptors, React Router
* **Tooling:** Docker Compose, Maven, GitHub Actions, Postman

---

## 🚀 Quick Start Guide (Local Environment)

### Prerequisites
* Java 21 JDK installed
* Maven 3.9+ installed
* Docker & Docker Compose installed

### 1. Clone & Build Parent Project
```bash
git clone [https://github.com/jatin-dev/skillbid.git](https://github.com/jatin-dev/skillbid.git)
cd skillbid
mvn clean install -DskipTests
2. Launch Infrastructure with Docker ComposeBashdocker-compose up -d postgres redis
3. Service Execution SequenceLaunch services in the following order:skillbid-discovery (Port 8761)skillbid-gateway (Port 8080)skillbid-auth-service (Port 8081)skillbid-profile-service (Port 8082)skillbid-bidding-service (Port 8083)🔗 Key Service Port MappingService NamePortBase URL / DashboardNetflix Eureka Dashboard8761http://localhost:8761Spring Cloud API Gateway8080http://localhost:8080Auth Microservice8081http://localhost:8080/api/v1/authProfile Microservice8082http://localhost:8080/api/v1/profilesBidding Microservice8083http://localhost:8080/api/v1/projects

🧪 Testing Suite
mvn test