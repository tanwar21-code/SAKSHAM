-- Migration: Add per-student assignment support for quizzes and scenarios
-- Adds student_id and assigned_to_all to assignments tables
BEGIN;

ALTER TABLE quiz_assignments
  ADD COLUMN IF NOT EXISTS student_id integer NULL,
  ADD COLUMN IF NOT EXISTS assigned_to_all boolean DEFAULT false;

ALTER TABLE scenario_assignments
  ADD COLUMN IF NOT EXISTS student_id integer NULL,
  ADD COLUMN IF NOT EXISTS assigned_to_all boolean DEFAULT false;

-- Optional: create index to speed lookups by student
CREATE INDEX IF NOT EXISTS idx_quiz_assignments_student_id ON quiz_assignments(student_id);
CREATE INDEX IF NOT EXISTS idx_scenario_assignments_student_id ON scenario_assignments(student_id);

-- Drills: support per-student drills and assigned_to_all flag
ALTER TABLE drills
  ADD COLUMN IF NOT EXISTS student_id integer NULL,
  ADD COLUMN IF NOT EXISTS assigned_to_all boolean DEFAULT false;
CREATE INDEX IF NOT EXISTS idx_drills_student_id ON drills(student_id);

COMMIT;
