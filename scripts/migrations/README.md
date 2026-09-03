Migration instructions

This repository includes SQL migrations under `scripts/migrations` to add per-student assignment support and per-student drills.

Run the migration against your database (replace with your DB client). Example using `psql`:

```bash
# on Windows (PowerShell)
psql "$env:DATABASE_URL" -f "scripts/migrations/20260903_add_student_assignments.sql"

# or using a local psql connection string
psql postgres://user:pass@host:5432/dbname -f scripts/migrations/20260903_add_student_assignments.sql
```

Backfill (optional)

If you want to expand existing class-level assignments to per-student rows, run custom backfill scripts (create one that enumerates students in each class and inserts rows into `quiz_assignments` / `scenario_assignments`). This is intentionally manual to allow you to review the approach.

Manual verification

1. Start the app and ensure `DATABASE_URL` is set (e.g., in `.env.local`).
2. Run the migration above.
3. Sign in as a teacher and visit the Teacher Dashboard.
4. Open the `Students` tab: `GET /api/teacher/students` — verify JSON response includes `students`, `total`, `page`, `perPage`.

Sample cURL commands

Fetch students (first page):

```bash
curl -H "Cookie: <your session cookie>" "http://localhost:3000/api/teacher/students?page=1&per_page=20"
```

Assign a quiz to selected students (IDs 10 and 11):

```bash
curl -X POST -H "Content-Type: application/json" -H "Cookie: <your session cookie>" \
  -d '{"quiz_id": 5, "student_ids": [10,11]}' \
  http://localhost:3000/api/teacher/quizzes/assign
```

Assign a quiz to all students in the institution:

```bash
curl -X POST -H "Content-Type: application/json" -H "Cookie: <your session cookie>" \
  -d '{"quiz_id": 5, "assign_to_all": true}' \
  http://localhost:3000/api/teacher/quizzes/assign
```

Assign a scenario to students with readiness <60% (client-side supported via button in UI): this operation currently selects students via the `students` API and posts their IDs to `/api/teacher/scenarios/assign`.

Smoke test script

I added `scripts/tests/smoke_api.js` for quick API smoke tests. Set `SERVER_URL` and `SESSION_COOKIE` then run:

```bash
SESSION_COOKIE="<your session cookie>" SERVER_URL="http://localhost:3000" node scripts/tests/smoke_api.js
```


Notes

- These migrations add nullable `student_id` and `assigned_to_all` flags; legacy `class_id` rows are kept for backward compatibility.
- After QA you can backfill and clean up legacy `class_id` references and drop unused tables.
