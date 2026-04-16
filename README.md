# Ezinne Portfolio - React + Spring Boot

This project is a production-ready personal portfolio starter for Ezinne Iroha Kalu. It includes a modern React frontend and a Java Spring Boot backend with PostgreSQL, Swagger, contact handling, and a SafeScan demo API.

## Stack
- Frontend: React, Vite, Tailwind CSS, Framer Motion
- Backend: Java 17, Spring Boot, Spring Web, Spring Data JPA, Validation, Mail, Swagger
- Database: PostgreSQL
- Deployment: Docker, Docker Compose

## Core API Endpoints (Windows PowerShell test)
```powershell
# Health
powershell 'Invoke-WebRequest http://localhost:8080/api/health | Select -Expand Content'

# Projects
powershell 'Invoke-WebRequest http://localhost:8080/api/projects | Select -Expand Content'

# Specific project
powershell 'Invoke-WebRequest http://localhost:8080/api/projects/payedge | Select -Expand Content'

# POST example (contact)
powershell 'Invoke-WebRequest -Uri http://localhost:8080/api/contact -Method Post -ContentType \"application/json\" -Body (ConvertTo-Json @{name=\"Test\";email=\"test@test.com\";message=\"Hi\"}) | Select -Expand Content'
```
- Swagger: http://localhost:8080/api/docs

## Run locally

### Backend
For local dev (recommended):
```powershell
cd backend
mvn spring-boot:run -Dspring.profiles.active=dev  # Uses H2 in-memory DB
```
For production (PostgreSQL):
Make sure PostgreSQL is running (port 5432), then:
```powershell
cd backend
mvn spring-boot:run
```

```powershell
cd backend
mvn spring-boot:run
# Or with dev profile (H2 DB):
mvn spring-boot:run -Dspring.profiles.active=dev
```

Default local database settings:
- database: `portfolio_db`
- username: `postgres`
- password: `postgres`
- port: `5432`

### Frontend
```powershell
cd frontend
npm install
npm run dev
```

## Run with Docker
**Prerequisite: Start Docker Desktop app first.**

From the project root:

```powershell
docker compose up --build
```

## Notes
- The backend seeds sample data automatically on first run.
- SafeScan is implemented as a rule-based demo service so the frontend works immediately.
- Contact messages are stored in the database. Email sending is optional and only active when mail properties are configured.
