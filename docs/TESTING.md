# Manual API Testing — curl commands

Prerequisites: backend running on `http://localhost:5000` (`cd backend && npm run dev`) with
MongoDB reachable. This walks through the full product flow end-to-end: signup → course →
publish → enroll → progress → quiz → certificate → dashboard.

All commands assume `bash`/Git Bash. On Windows PowerShell, swap `curl -s -X POST ... -d '...'`
for `Invoke-RestMethod` or quote JSON bodies with escaped double quotes.

---

## 1. Auth

### Signup instructor
```bash
curl -s -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Ian Instructor","email":"instructor@example.com","password":"password123","role":"instructor"}'
```
Copy `data.token` from the response into `INSTRUCTOR_TOKEN` below.

### Signup student
```bash
curl -s -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Sam Student","email":"student@example.com","password":"password123","role":"student"}'
```
Copy `data.token` into `STUDENT_TOKEN`.

### Login (either role)
```bash
curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student@example.com","password":"password123"}'
```

### Get current user
```bash
curl -s http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

### Validation error example (bad email / short password)
```bash
curl -s -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Bad","email":"not-an-email","password":"123"}'
```
Expect `400` with `success: false` and an `errors` array.

---

## 2. Course

### Create course (instructor)
```bash
curl -s -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $INSTRUCTOR_TOKEN" \
  -d '{"title":"Intro to React","description":"Learn the basics of React"}'
```
Copy `data.course._id` into `COURSE_ID`. Note the course is created with `isPublished: false` and empty `content`.

### Add lesson content (instructor)
Notes-type content is plain JSON (no file needed):
```bash
curl -s -X POST http://localhost:5000/api/courses/$COURSE_ID/content \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $INSTRUCTOR_TOKEN" \
  -d '{"type":"notes","title":"Lesson 1","notesBody":"Intro notes"}'
```
Repeat with a second lesson (`"title":"Lesson 2"`) so there's more than one to track progress against.
Copy each `data.course.content[i]._id` — these are the lesson ids used later for progress updates.

Video/pdf content instead requires `multipart/form-data` with the file under field `file`:
```bash
curl -s -X POST http://localhost:5000/api/courses/$COURSE_ID/content \
  -H "Authorization: Bearer $INSTRUCTOR_TOKEN" \
  -F "type=video" -F "title=Lesson 3" -F "file=@/path/to/video.mp4"
```

### Publish the course (instructor)
```bash
curl -s -X PUT http://localhost:5000/api/courses/$COURSE_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $INSTRUCTOR_TOKEN" \
  -d '{"isPublished":true}'
```

### List published courses (public)
```bash
curl -s http://localhost:5000/api/courses
```
Expect the course to appear now that it's published.

### Try creating a course as a student (should 403)
```bash
curl -s -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{"title":"x","description":"y"}'
```

---

## 3. Enrollment & progress

### Enroll (student)
```bash
curl -s -X POST http://localhost:5000/api/enrollments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{"course":"'"$COURSE_ID"'"}'
```
Copy `data.enrollment._id` into `ENROLLMENT_ID`. Expect `progress: 0`.

### Duplicate enroll (should 400)
Re-run the same request — expect `"You are already enrolled in this course"`.

### Complete lesson 1 (student)
```bash
curl -s -X PATCH http://localhost:5000/api/enrollments/$ENROLLMENT_ID/progress \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{"completedLessonId":"'"$LESSON1_ID"'"}'
```
With 2 total lessons, expect `progress: 50`.

### Re-complete the same lesson (should 400)
```bash
curl -s -X PATCH http://localhost:5000/api/enrollments/$ENROLLMENT_ID/progress \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{"completedLessonId":"'"$LESSON1_ID"'"}'
```
Expect `"Lesson already completed"`.

### Complete lesson 2 (student)
```bash
curl -s -X PATCH http://localhost:5000/api/enrollments/$ENROLLMENT_ID/progress \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{"completedLessonId":"'"$LESSON2_ID"'"}'
```
Expect `progress: 100`.

### Missing completedLessonId (should 400, not 500)
```bash
curl -s -X PATCH http://localhost:5000/api/enrollments/$ENROLLMENT_ID/progress \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{}'
```
Expect a validation error, not `Internal Server Error`.

### Instructor tries to update a student's progress (should 403)
```bash
curl -s -X PATCH http://localhost:5000/api/enrollments/$ENROLLMENT_ID/progress \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $INSTRUCTOR_TOKEN" \
  -d '{"completedLessonId":"'"$LESSON1_ID"'"}'
```

### Instructor views enrollments for their course
```bash
curl -s http://localhost:5000/api/enrollments/course/$COURSE_ID \
  -H "Authorization: Bearer $INSTRUCTOR_TOKEN"
```

### Student views their own enrollments
```bash
curl -s http://localhost:5000/api/enrollments/me \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

---

## 4. Quiz

### Create quiz (instructor only)
```bash
curl -s -X POST http://localhost:5000/api/quiz \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $INSTRUCTOR_TOKEN" \
  -d '{
    "course": "'"$COURSE_ID"'",
    "title": "Module 1 Quiz",
    "passingScore": 60,
    "questions": [
      { "question": "2 + 2 = ?", "options": ["3", "4", "5"], "correctAnswer": "4" },
      { "question": "Capital of France?", "options": ["Berlin", "Paris", "Rome"], "correctAnswer": "Paris" }
    ]
  }'
```
Copy `data.quiz._id` into `QUIZ_ID`, and each `data.quiz.questions[i]._id` for the submit step.

### Try creating a quiz as a student (should 403)
```bash
curl -s -X POST http://localhost:5000/api/quiz \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{"course":"'"$COURSE_ID"'","passingScore":60,"questions":[{"question":"x","options":["a","b"],"correctAnswer":"a"}]}'
```
Expect `403 Access denied: requires role(s) [instructor]`.

### Fetch quiz for a course (student) — correctAnswer must NOT appear
```bash
curl -s http://localhost:5000/api/quiz/$COURSE_ID \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

### Submit quiz (student) — auto-graded
```bash
curl -s -X POST http://localhost:5000/api/quiz/$QUIZ_ID/submit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{
    "answers": [
      { "question": "'"$QUESTION_1_ID"'", "selectedAnswer": "4" },
      { "question": "'"$QUESTION_2_ID"'", "selectedAnswer": "Rome" }
    ]
  }'
```
Expect `score: 50`, `passed: false` (since passingScore is 60 and only 1/2 correct).
Resubmit with both correct to confirm `score: 100`, `passed: true`.

### Get attempts (student sees own / instructor sees all for their course)
```bash
curl -s http://localhost:5000/api/quiz/$QUIZ_ID/attempts \
  -H "Authorization: Bearer $STUDENT_TOKEN"

curl -s http://localhost:5000/api/quiz/$QUIZ_ID/attempts \
  -H "Authorization: Bearer $INSTRUCTOR_TOKEN"
```

---

## 5. Certificate

Certificate issuance requires **both**: a passing `QuizAttempt` for the course's quiz, and `progress: 100`
on the student's enrollment. Do this after finishing sections 3 and 4 above.

### Generate certificate before finishing the course (should 403)
Enroll a fresh student, pass the quiz, but leave progress under 100% — expect:
```bash
curl -s -X POST http://localhost:5000/api/certificates/$COURSE_ID/generate \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```
`"You must complete 100% of the course before a certificate can be issued"`.

### Generate certificate (student, quiz passed + 100% progress)
```bash
curl -s -X POST http://localhost:5000/api/certificates/$COURSE_ID/generate \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```
Expect `201` with `data.certificate`. Re-run the same call — expect `200` with the same certificate
(idempotent, not a duplicate-key error) since one certificate per student/course is enforced.

### List my certificates
```bash
curl -s http://localhost:5000/api/certificates/me \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

### Get certificate by id
```bash
curl -s http://localhost:5000/api/certificates/$CERTIFICATE_ID \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```
Note: this route requires auth and is restricted to the certificate's owning student — a different
user's token (even the course's instructor) gets `403`.

---

## 6. Dashboard

### Student dashboard
```bash
curl -s http://localhost:5000/api/dashboard/student \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```
Expect `stats.coursesEnrolled`, `stats.avgProgress`, `stats.certificatesEarned` to reflect the
enrollment/certificate created above, and `courses[]` to list the course at `progress: 100`.

### Instructor dashboard
```bash
curl -s http://localhost:5000/api/dashboard/instructor \
  -H "Authorization: Bearer $INSTRUCTOR_TOKEN"
```
Expect `stats.totalCourses`, `stats.totalStudents`, `stats.certificatesIssued` to reflect the
course/enrollments/certificate created above.

---

## 7. No-token / expired-token checks

```bash
curl -s http://localhost:5000/api/auth/me
# -> 401 "No token provided, authorization denied"

curl -s http://localhost:5000/api/auth/me -H "Authorization: Bearer garbage"
# -> 401 "Invalid token"
```

---

## Known gaps (not covered by the above, flagged for follow-up)

- No frontend login/signup page yet — the `token` used by `axiosClient` must be set manually in
  `localStorage` (e.g. via browser devtools) using a token from the curl flow above.
- `GET /api/courses/:certificateId`-style "public verification link" isn't actually public — see
  the note in `docs/API_CONTRACT.md` §6.
- Malformed Mongo ObjectIds passed to most `:id` route params (courses, certificates) currently
  surface as a generic `500 Internal Server Error` instead of a `400`/`404`. Only
  `POST /api/enrollments` has been hardened against this (`isMongoId()` validator) so far.
