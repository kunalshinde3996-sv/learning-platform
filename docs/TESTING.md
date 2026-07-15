# Manual API Testing — curl commands

Prerequisites: backend running on `http://localhost:5000` (`cd backend && npm run dev`) with
MongoDB reachable. Course creation isn't built yet (that's a teammate's module), so quiz testing
below inserts a placeholder course directly via `mongosh` — swap in the real
`POST /api/courses` call once that module exists.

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

## 2. Creating a placeholder course (until the course module exists)

```bash
mongosh "mongodb://127.0.0.1:27017/learning-platform" --eval '
  const instructor = db.users.findOne({ email: "instructor@example.com" });
  const result = db.courses.insertOne({
    title: "Intro to React",
    description: "Placeholder course for quiz testing",
    instructor: instructor._id,
    content: [],
    isPublished: true,
    createdAt: new Date(),
    updatedAt: new Date()
  });
  print(result.insertedId);
'
```
Save the printed id as `COURSE_ID`.

---

## 3. Quiz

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

### Get attempts (student sees own)
```bash
curl -s http://localhost:5000/api/quiz/$QUIZ_ID/attempts \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

### Get attempts (instructor sees all for their course)
```bash
curl -s http://localhost:5000/api/quiz/$QUIZ_ID/attempts \
  -H "Authorization: Bearer $INSTRUCTOR_TOKEN"
```

---

## 4. No-token / expired-token checks

```bash
curl -s http://localhost:5000/api/auth/me
# -> 401 "No token provided, authorization denied"

curl -s http://localhost:5000/api/auth/me -H "Authorization: Bearer garbage"
# -> 401 "Invalid token"
```
