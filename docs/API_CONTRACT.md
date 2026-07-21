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

Request body (only `title`/`description` are read — `content` cannot be seeded here; use the content endpoint below):
```json
{ "title": "Intro to React", "description": "..." }
```
Response `201`: `{ success: true, data: { course } }` — created with `content: []`, `isPublished: false`.

### GET /api/courses
Public — no `authMiddleware` on this route. Returns published courses only (`isPublished: true`), sorted newest first. Supports no pagination yet (`?page=&limit=` are not implemented despite the original plan).

> Note: the controller has a dead branch that would show an instructor their own unpublished courses if `req.user` were set, but since this route has no auth middleware, `req.user` is always undefined and the branch never runs. Not a bug per the current contract (route is documented as public), but worth knowing if "see my drafts" is expected here — currently only the instructor dashboard (`GET /api/dashboard/instructor`) surfaces an instructor's unpublished courses.

### GET /api/courses/:courseId
Public. Single course with populated `instructor` (`name`, `email`) and its `content` array.

### PUT /api/courses/:courseId
Private — instructor only, must own the course. Body may include any of `title`, `description`, `isPublished`.

### DELETE /api/courses/:courseId
Private — instructor only, must own the course. Also deletes any uploaded video/pdf files on disk for that course's content.

### POST /api/courses/:courseId/content
Private — instructor only, must own the course. **`multipart/form-data`**, not JSON (differs from the original plan):
- Fields: `type` (`video` | `pdf` | `notes`), `title`.
- For `type: "video"` or `type: "pdf"`: attach the file under form field `file`; the server stores it under `backend/uploads/{videos|pdfs}/` and sets `content[].url` to the resulting `/uploads/...` path. Max size 150MB (see `backend/middleware/uploadMiddleware.js`).
- For `type: "notes"`: send `notesBody` (string) instead of a file; it's stored directly as `content[].url`.

Response `201`: `{ success: true, data: { course } }` — the whole updated course, not just the new content item.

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
Recalculates `progress` (%) as `completedLessons.length / course.content.length * 100`. Returns `400` if `completedLessonId` is already in `completedLessons` (no double-counting).

> Uses the `Enrollment` model already defined — don't redefine it.

---

## 5. Dashboard Module (owned by teammate)

### GET /api/dashboard/instructor
Private — instructor only.

Response `200`:
```json
{
  "success": true,
  "data": {
    "stats": { "totalCourses": 3, "totalStudents": 42, "certificatesIssued": 5 },
    "courses": [
      { "courseId": "...", "title": "Intro to React", "isPublished": true, "enrolledCount": 20 }
    ]
  }
}
```
> Simplified vs. the original plan: this does **not** include average quiz pass rate — only course/student/certificate counts.

### GET /api/dashboard/student
Private — student only.

Response `200`:
```json
{
  "success": true,
  "data": {
    "stats": { "coursesEnrolled": 2, "avgProgress": 75, "certificatesEarned": 1 },
    "courses": [
      { "enrollmentId": "...", "courseId": "...", "title": "Intro to React", "instructor": "Jane Doe", "progress": 100 }
    ]
  }
}
```
> Simplified vs. the original plan: this does **not** include quiz attempt history — only enrollment/progress/certificate counts.

> Read-only aggregation endpoints — compose data from `Course`, `Enrollment`, `QuizAttempt`, `Certificate` models. No new schemas needed.

---

## 6. Certificate Module (owned by teammate)

### POST /api/certificates/:courseId/generate
Private — student only. `courseId` is a URL param, not a request body (differs from the original plan — no body needed).

Verifies the student has a passing `QuizAttempt` for the course's quiz **and** has an `Enrollment` with `progress === 100` for that course; `403` if either check fails. If a certificate already exists for this student/course, returns `200` with the existing certificate instead of erroring (idempotent).

Response `201` (first issue) or `200` (already existed): `{ success: true, data: { certificate } }` (enforce one certificate per student/course — unique index already on the model).

### GET /api/certificates/me
Private — student only. List of the current student's certificates.

### GET /api/certificates/:certificateId
Private (any authenticated role) — restricted to the certificate's owning student; any other caller gets `403`. Returns a flattened shape, not the raw `Certificate` document:
```json
{ "success": true, "data": { "certificate": { "_id": "...", "studentName": "...", "courseName": "...", "completionDate": "...", "certificateUrl": "..." } } }
```
> Note: since this is student-only and owner-restricted, it does **not** currently work as a public verification link (e.g. an employer clicking `certificateUrl` without the student's own JWT would get a 401/403). Flagging in case the "verification link" use case from the original plan still matters — would need a public/unauthenticated read.

> Uses the `Certificate` model already defined — don't redefine it.

---

## Integration notes for the team

1. Do not create new Mongoose models for `User`, `Course`, `Enrollment`, `Quiz`, `QuizAttempt`, or `Certificate` — they already exist in `backend/models/`. Import and extend them.
2. All new routers get mounted in `backend/server.js` following the pattern already used for `/api/auth` and `/api/quiz` (see the comment block above those two lines).
3. Reuse `authMiddleware` and `roleMiddleware('instructor' | 'student')` from `backend/middleware/` for any route requiring auth/role checks.
4. Reuse `sendSuccess` / `sendError` from `backend/utils/apiResponse.js` for consistent response shape.
5. Validate request bodies with `express-validator` the same way `authRoutes.js` / `quizRoutes.js` do.
