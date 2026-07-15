# API Contract — Online Learning Platform

Base URL (local): `http://localhost:5000/api`

## Conventions

**Auth header** (all private routes):
```
Authorization: Bearer <JWT>
```

**Success response shape:**
```json
{ "success": true, "message": "...", "data": { ... } }
```

**Error response shape:**
```json
{ "success": false, "message": "...", "errors": [ ... optional ... ] }
```

**Roles:** `student` | `instructor`. JWT payload contains `{ userId, role }`.

---

## 1. Auth Module (built by team lead — DONE)

### POST /api/auth/signup
Public.

Request body:
```json
{ "name": "Jane Doe", "email": "jane@example.com", "password": "secret123", "role": "student" }
```
Response `201`:
```json
{
  "success": true,
  "message": "Account created successfully",
  "data": {
    "token": "<jwt>",
    "user": { "id": "...", "name": "Jane Doe", "email": "jane@example.com", "role": "student" }
  }
}
```

### POST /api/auth/login
Public.

Request body:
```json
{ "email": "jane@example.com", "password": "secret123" }
```
Response `200`: same shape as signup (`token` + `user`).

### GET /api/auth/me
Private (any authenticated role).

Response `200`:
```json
{ "success": true, "message": "Current user fetched", "data": { "user": { "_id": "...", "name": "...", "email": "...", "role": "..." } } }
```

---

## 2. Quiz Module (built by team lead — DONE)

### POST /api/quiz
Private — instructor only. Instructor must own the target course.

Request body:
```json
{
  "course": "<courseId>",
  "title": "Module 1 Quiz",
  "passingScore": 60,
  "questions": [
    { "question": "2 + 2 = ?", "options": ["3", "4", "5"], "correctAnswer": "4" }
  ]
}
```
Response `201`: `{ success: true, data: { quiz } }`

### GET /api/quiz/:courseId
Private — student or instructor. `correctAnswer` is never returned.

Response `200`:
```json
{
  "success": true,
  "data": {
    "quiz": {
      "_id": "...",
      "course": "...",
      "title": "Module 1 Quiz",
      "passingScore": 60,
      "questions": [{ "_id": "...", "question": "2 + 2 = ?", "options": ["3", "4", "5"] }]
    }
  }
}
```

### POST /api/quiz/:quizId/submit
Private — student only.

Request body:
```json
{ "answers": [{ "question": "<questionId>", "selectedAnswer": "4" }] }
```
Response `201`:
```json
{
  "success": true,
  "message": "Quiz passed",
  "data": { "attemptId": "...", "score": 100, "passed": true, "correctCount": 1, "totalQuestions": 1, "passingScore": 60 }
}
```

### GET /api/quiz/:quizId/attempts
Private. Student sees own attempts; instructor (course owner) sees all attempts.

Response `200`: `{ success: true, data: { attempts: [ QuizAttempt, ... ] } }`

---

## 3. Course Module (owned by teammate — course upload)

### POST /api/courses
Private — instructor only.

Request body:
```json
{ "title": "Intro to React", "description": "...", "content": [ { "type": "video", "title": "Lesson 1", "url": "https://..." } ] }
```
Response `201`: `{ success: true, data: { course } }`

### GET /api/courses
Public. List of published courses (supports pagination query params `?page=&limit=`).

### GET /api/courses/:courseId
Public. Single course with populated `content`.

### PUT /api/courses/:courseId
Private — instructor only, must own the course.

### DELETE /api/courses/:courseId
Private — instructor only, must own the course.

### POST /api/courses/:courseId/content
Private — instructor only. Adds a video/pdf/notes item to `content[]`.
```json
{ "type": "pdf", "title": "Lecture Notes", "url": "https://..." }
```

> Uses `Course` model (`backend/models/Course.js`) already defined by the auth/DB layer — don't redefine it.

---

## 4. Enrollment & Progress Module (owned by teammate)

### POST /api/enrollments
Private — student only.
```json
{ "course": "<courseId>" }
```
Response `201`: `{ success: true, data: { enrollment } }` (enforce one enrollment per student/course — unique index already on the model).

### GET /api/enrollments/me
Private — student only. List of the current student's enrollments with progress.

### GET /api/enrollments/course/:courseId
Private — instructor only, must own the course. List of students enrolled.

### PATCH /api/enrollments/:enrollmentId/progress
Private — student only, must own the enrollment.
```json
{ "completedLessonId": "<contentItemId>" }
```
Recalculates `progress` (%) as `completedLessons.length / course.content.length * 100`.

> Uses the `Enrollment` model already defined — don't redefine it.

---

## 5. Dashboard Module (owned by teammate)

### GET /api/dashboard/instructor
Private — instructor only. Aggregate: courses created, total enrolled students, average quiz pass rate.

### GET /api/dashboard/student
Private — student only. Aggregate: enrolled courses + progress, quiz attempt history, certificates earned.

> Read-only aggregation endpoints — compose data from `Course`, `Enrollment`, `QuizAttempt`, `Certificate` models. No new schemas needed.

---

## 6. Certificate Module (owned by teammate)

### POST /api/certificates
Private — student only. Server should verify the student passed the course's quiz (check `QuizAttempt.passed`) and has 100% progress before issuing.
```json
{ "course": "<courseId>" }
```
Response `201`: `{ success: true, data: { certificate } }` (enforce one certificate per student/course — unique index already on the model).

### GET /api/certificates/me
Private — student only. List of the current student's certificates.

### GET /api/certificates/:certificateId
Public (or private, team's choice) — used for certificate verification links.

> Uses the `Certificate` model already defined — don't redefine it.

---

## Integration notes for the team

1. Do not create new Mongoose models for `User`, `Course`, `Enrollment`, `Quiz`, `QuizAttempt`, or `Certificate` — they already exist in `backend/models/`. Import and extend them.
2. All new routers get mounted in `backend/server.js` following the pattern already used for `/api/auth` and `/api/quiz` (see the comment block above those two lines).
3. Reuse `authMiddleware` and `roleMiddleware('instructor' | 'student')` from `backend/middleware/` for any route requiring auth/role checks.
4. Reuse `sendSuccess` / `sendError` from `backend/utils/apiResponse.js` for consistent response shape.
5. Validate request bodies with `express-validator` the same way `authRoutes.js` / `quizRoutes.js` do.
