# TaskBoard — Full-Stack Kanban App

A full-stack task management application with a **React TypeScript** Kanban frontend and a **Spring Boot 3** REST API backend, containerised with Docker Compose.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Axios |
| Styling | Plain CSS with CSS custom properties |
| Backend | Spring Boot 3.2, Java 17 |
| Persistence | Spring Data JPA, PostgreSQL 16 |
| API Docs | OpenAPI 3 / Swagger UI |
| Infra | Docker, Docker Compose, Nginx |

---

## Features

- **Kanban board** — three columns: To do / In progress / Done
- **Create, edit, delete** tasks via a clean modal
- **Move tasks** between columns from a card action menu
- **Priority levels** — Low / Medium / High with colour-coded indicators
- **Due dates** — relative time display with overdue warnings
- **Assignees** — with avatar initials
- **Search** — filter across title, description, and assignee
- **Live stats** in the header (task count per column)

---

## Project Structure

```
taskboard/
├── backend/                        # Spring Boot 3 REST API
│   ├── src/main/java/com/prabhu/taskboard/
│   │   ├── config/                 # CORS configuration
│   │   ├── controller/             # TaskController
│   │   ├── dto/                    # Request/Response DTOs
│   │   ├── entity/                 # Task entity
│   │   ├── exception/              # ResourceNotFoundException, GlobalExceptionHandler
│   │   ├── repository/             # TaskRepository (JPA)
│   │   └── service/                # TaskService
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/                       # React + TypeScript
│   ├── src/
│   │   ├── api/taskApi.ts          # Axios API layer
│   │   ├── components/
│   │   │   ├── KanbanColumn.tsx
│   │   │   ├── TaskCard.tsx
│   │   │   └── TaskModal.tsx
│   │   ├── hooks/useTasks.ts       # useReducer state management
│   │   ├── types/index.ts          # TypeScript types
│   │   ├── App.tsx                 # Root component
│   │   └── styles.css
│   ├── Dockerfile
│   ├── nginx.conf                  # Proxies /api/ to backend
│   └── package.json
│
└── docker-compose.yml
```

---

## Getting Started

### Option 1 — Docker Compose (full stack, one command)

```bash
git clone https://github.com/YOUR_USERNAME/taskboard.git
cd taskboard
docker-compose up --build
```

Open **http://localhost:3000** — the app is live.

> First build takes 3–5 minutes (Maven + npm). Subsequent builds are fast.

### Option 2 — Run locally (for development)

**Prerequisites:** Java 17+, Maven, Node.js 20+, PostgreSQL

```bash
# 1. Start PostgreSQL
docker run -d \
  -e POSTGRES_DB=taskboard_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 postgres:16-alpine

# 2. Start backend
cd backend
mvn spring-boot:run

# 3. Start frontend (new terminal)
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173 (Vite dev server with HMR)  
Backend: http://localhost:8080  
Swagger UI: http://localhost:8080/swagger-ui.html

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/tasks` | Get all tasks |
| `GET` | `/api/v1/tasks?status=TODO` | Filter by status |
| `GET` | `/api/v1/tasks/{id}` | Get task by ID |
| `POST` | `/api/v1/tasks` | Create a task |
| `PUT` | `/api/v1/tasks/{id}` | Update a task |
| `PATCH` | `/api/v1/tasks/{id}/status?status=DONE` | Move to column |
| `DELETE` | `/api/v1/tasks/{id}` | Delete a task |

### Create task — example request

```bash
curl -X POST http://localhost:8080/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write unit tests",
    "description": "Cover all service layer methods",
    "status": "TODO",
    "priority": "HIGH",
    "dueDate": "2025-03-31",
    "assignee": "Prabhu"
  }'
```

### Valid enum values

| Field | Values |
|---|---|
| `status` | `TODO`, `IN_PROGRESS`, `DONE` |
| `priority` | `LOW`, `MEDIUM`, `HIGH` |

---

## Running Tests

```bash
cd backend
mvn test
```

Covers all service methods: create with defaults, partial update, delete, 404 error paths.

---

## Architecture Decisions

**`useReducer` for state** — the `useTasks` hook manages all task state with a typed reducer, keeping the components completely free of async logic and API calls.

**Optimistic-style updates** — API calls dispatch immediately to local state on success, so the board feels instant with no separate loading state per action.

**Vite proxy in dev / Nginx proxy in prod** — the frontend always calls `/api/...` relative paths; the routing layer (Vite dev server or Nginx) forwards to the backend. No CORS configuration needed in production.

**`ddl-auto: create-drop`** — the backend auto-creates the schema from JPA entities on startup. Swap to `validate` + Flyway migrations before production use.

---

## What I Would Add Next

- [ ] Drag-and-drop between columns
- [ ] Task labels / tags
- [ ] Optimistic UI updates (update board before API confirms)
- [ ] Flyway database migrations
- [ ] GitHub Actions CI with test + Docker build/push

---

## Author

**Prabhu Shankar K** — Technology Analyst at Infosys  
[LinkedIn](https://linkedin.com/in/prabhu-shankar-kaippillil/) · [Email](mailto:prabhukaippillil@gmail.com)
