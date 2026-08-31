---

### `4_API_DESIGN.md`
```markdown
# 🔌 API Design Document - SkillBid (v4.1)

## 1. Authentication & Security API (`skillbid-auth-service`)

### 1.1 Register User
* **Endpoint:** `POST /api/v1/auth/register`
* **Access:** Public
* **Request Payload:**
```json
{
  "email": "jatin.dev@example.com",
  "password": "SecurePassword123!",
  "role": "ROLE_FREELANCER"
}
Response Payload (201 Created):

JSON
{
  "success": true,
  "message": "User registered successfully.",
  "data": {
    "userId": "a1b2c3d4-e5f6-7890-abcd-1234567890ab",
    "email": "jatin.dev@example.com",
    "role": "ROLE_FREELANCER"
  },
  "errors": null,
  "timestamp": "2026-08-02T14:12:57Z"
}
1.2 User Login
Endpoint: POST /api/v1/auth/login

Access: Public

Request Payload:

JSON
{
  "email": "jatin.dev@example.com",
  "password": "SecurePassword123!"
}
Response Payload (200 OK):

JSON
{
  "success": true,
  "message": "Authentication successful.",
  "data": {
    "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "d8e9f012-3456-7890-abcd-ef1234567890",
    "tokenType": "Bearer",
    "expiresInSeconds": 900
  },
  "errors": null,
  "timestamp": "2026-08-02T14:12:57Z"
}
2. Marketplace & Bidding API (skillbid-bidding-service)
2.1 Search & Filter Projects
Endpoint: GET /api/v1/projects?page=0&size=10&minBudget=500&maxBudget=5000&status=ACTIVE

Access: Authenticated Users

Response Payload (200 OK):

JSON
{
  "success": true,
  "message": "Projects fetched successfully.",
  "data": {
    "content": [
      {
        "id": "c9f8e7d6-c5b4-a321-9876-543210fedcba",
        "title": "Build Spring Boot Microservice Platform",
        "description": "Looking for a Java expert to build a microservices backend...",
        "minBudget": 1000.00,
        "maxBudget": 3000.00,
        "status": "ACTIVE",
        "skills": ["Java", "Spring Boot", "PostgreSQL", "Redis"]
      }
    ],
    "page": 0,
    "size": 10,
    "totalElements": 1,
    "totalPages": 1,
    "last": true
  },
  "errors": null,
  "timestamp": "2026-08-02T14:12:57Z"
}
2.2 Place Atomic Bid
Endpoint: POST /api/v1/bids

Access: Restricted to ROLE_FREELANCER

Request Payload:

JSON
{
  "projectId": "c9f8e7d6-c5b4-a321-9876-543210fedcba",
  "bidAmount": 1500.00,
  "deliveryDays": 10,
  "coverLetter": "I have extensive experience with Spring Boot microservices..."
}
Response Payload (201 Created):

JSON
{
  "success": true,
  "message": "Bid submitted successfully via atomic reservation.",
  "data": {
    "proposalId": "f1e2d3c4-b5a6-9788-1122-334455667788",
    "projectId": "c9f8e7d6-c5b4-a321-9876-543210fedcba",
    "status": "RESERVED_AND_PERSISTED"
  },
  "errors": null,
  "timestamp": "2026-08-02T14:12:57Z"
}