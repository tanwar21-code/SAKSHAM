-- Backfill: expand existing class-level assignments into per-student rows
-- This will iterate existing quiz_assignments and scenario_assignments with a class_id
-- and create per-student rows for current students in those classes.
-- Run inside a transaction. Review before running in production.

BEGIN;

-- Quiz assignments backfill
INSERT INTO quiz_assignments (quiz_id, teacher_id, student_id, class_id, assigned_to_all, assigned_at, due_at, is_active)
SELECT qa.quiz_id, qa.teacher_id, sc.student_id, qa.class_id, false, qa.assigned_at, qa.due_at, qa.is_active
FROM quiz_assignments qa
JOIN student_classes sc ON sc.class_id = qa.class_id AND sc.is_current = true
WHERE qa.class_id IS NOT NULL
  AND qa.student_id IS NULL
  AND qa.assigned_to_all = false
  AND NOT EXISTS (
    SELECT 1 FROM quiz_assignments q2 WHERE q2.quiz_id = qa.quiz_id AND q2.student_id = sc.student_id
  );

-- Scenario assignments backfill
INSERT INTO scenario_assignments (scenario_id, teacher_id, student_id, class_id, assigned_to_all, assigned_at, due_at, is_active)
SELECT sa.scenario_id, sa.teacher_id, sc.student_id, sa.class_id, false, sa.assigned_at, sa.due_at, sa.is_active
FROM scenario_assignments sa
JOIN student_classes sc ON sc.class_id = sa.class_id AND sc.is_current = true
WHERE sa.class_id IS NOT NULL
  AND sa.student_id IS NULL
  AND sa.assigned_to_all = false
  AND NOT EXISTS (
    SELECT 1 FROM scenario_assignments s2 WHERE s2.scenario_id = sa.scenario_id AND s2.student_id = sc.student_id
  );

-- Drills backfill (create per-student drill rows where applicable)
INSERT INTO drills (institution_id, teacher_id, class_id, student_id, disaster_id, title, instructions, scheduled_at, assigned_to_all, created_at)
SELECT d.institution_id, d.teacher_id, d.class_id, sc.student_id, d.disaster_id, d.title, d.instructions, d.scheduled_at, false, NOW()
FROM drills d
JOIN student_classes sc ON sc.class_id = d.class_id AND sc.is_current = true
WHERE d.class_id IS NOT NULL
  AND d.student_id IS NULL
  AND d.assigned_to_all = false
  AND NOT EXISTS (
    SELECT 1 FROM drills d2 WHERE d2.id = d.id AND d2.student_id = sc.student_id
  );

COMMIT;

-- Note: This script intentionally does not delete or modify existing class-level rows.
-- After verifying correctness, you may choose to remove legacy class-level assignments.
