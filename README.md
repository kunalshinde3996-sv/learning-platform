# Online Learning Platform

A full-stack e-learning platform: course upload, enrollment + progress tracking,
quizzes with auto-grading, instructor/student dashboards, and certificate generation.

**Stack:** React.js (frontend) · Node.js + Express.js (backend) · MongoDB + Mongoose · JWT auth

## Team & module ownership

| Module | Owner |
|---|---|
| System architecture, DB schema, JWT auth, quiz/auto-grading, final integration | Team lead |
| Course upload (creation + video/PDF/notes upload) | Member 2 |
| Enrollment + progress tracking | Member 3 |
| Dashboards (instructor + student) | Member 4 |
| Certificate generation + testing | Member 5 |

See [`docs/API_CONTRACT.md`](docs/API_CONTRACT.md) for the full endpoint contract, including
endpoints owned by other members — define your routes against that contract so everything
integrates cleanly with the auth/DB layer.

## Folder structure

```
LearningPlatform/
├── backend/
│   ├── config/            # DB connection (db.js)
│   ├── models/            # Mongoose schemas: User, Course, Enrollment, Quiz, QuizAttempt, Certificate
│   ├── controllers/       # Request handlers (business logic)
│   ├── routes/            # Express routers, one file per resource
│   ├── middleware/        # authMiddleware, roleMiddleware, errorMiddleware
│   ├── utils/              # Shared helpers (apiResponse.js)
│   ├── server.js          # App entry point — mounts routers, starts server
│   ├── .env.example       # Copy to .env and fill in real values
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/           # axios client with JWT interceptor
│   │   ├── components/    # Shared/reusable UI components
│   │   ├── pages/         # Route-level pages (dashboards, course pages, etc.)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── .env.example
│   └── package.json
├── docs/
│   └── API_CONTRACT.md    # Full API contract for every module
├── postman/
│   └── LearningPlatform.postman_collection.json
└── .gitignore
```

### Adding a new module (course / enrollment / dashboard / certificate)

1. Add your Mongoose model to `backend/models/` **only if it doesn't already exist** — `User`,
   `Course`, `Enrollment`, `Quiz`, `QuizAttempt`, and `Certificate` are already defined.
2. Add a controller in `backend/controllers/` and a router in `backend/routes/`.
3. Mount your router in `backend/server.js` (follow the existing `app.use('/api/quiz', quizRoutes)` pattern).
4. Protect routes with `authMiddleware` / `roleMiddleware('instructor' | 'student')` from `backend/middleware/`.
5. Use `sendSuccess` / `sendError` from `backend/utils/apiResponse.js` for consistent responses.
6. Build your frontend pages under `frontend/src/pages/`.

## Setup instructions

### Prerequisites
- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string

### Backend

```bash
cd backend
npm install
cp .env.example .env    # then fill in MONGO_URI / JWT_SECRET
npm run dev              # starts on http://localhost:5000 (nodemon, auto-reload)
```

Environment variables (`backend/.env`):

| Variable | Description |
|---|---|
| `PORT` | Port the API listens on (default `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWTs — use a long random string |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d` |
| `CLIENT_ORIGIN` | Allowed CORS origin(s) for the frontend, comma-separated |

Health check: `GET http://localhost:5000/api/health`

### Frontend

```bash
cd frontend
npm install
cp .env.example .env    # VITE_API_BASE_URL defaults to http://localhost:5000/api
npm run dev              # starts on http://localhost:5173
```

## Testing the API

See [`postman/LearningPlatform.postman_collection.json`](postman/LearningPlatform.postman_collection.json)
(importable into Postman) and [`docs/TESTING.md`](docs/TESTING.md) for equivalent curl commands
covering signup, login, and the full quiz create → fetch → submit flow.

## Auth model

- Signup/login return a JWT containing `{ userId, role }`, signed with `JWT_SECRET`.
- Send it on every private request: `Authorization: Bearer <token>`.
- `authMiddleware` verifies the token and sets `req.user = { userId, role }`.
- `roleMiddleware('instructor')` (or `'student'`) restricts a route to that role; chain it after `authMiddleware`.
