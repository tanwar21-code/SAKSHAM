import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { query } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== 'teacher') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { quiz_id, class_id, student_ids, assign_to_all, due_at } = body;
    if (!quiz_id) return NextResponse.json({ error: 'quiz_id is required' }, { status: 400 });

    // If student_ids provided, validate they belong to the same institution
    if (Array.isArray(student_ids) && student_ids.length > 0) {
      const students = await query(`SELECT id FROM students WHERE id = ANY($1) AND institution_id = $2`, [student_ids, session.institutionId]);
      if (students.length !== student_ids.length) {
        return NextResponse.json({ error: 'One or more selected students are invalid or not in your institution' }, { status: 403 });
      }

      // Insert assignment rows per student
      for (const sid of student_ids) {
        await query(
          `INSERT INTO quiz_assignments (quiz_id, teacher_id, student_id, class_id, assigned_to_all, assigned_at, due_at, is_active)
           VALUES ($1, $2, $3, NULL, false, NOW(), $4, true)`,
          [quiz_id, session.userId, sid, due_at || null]
        );
      }

      return NextResponse.json({ success: true });
    }

    // Assign to all students in institution
    if (assign_to_all) {
      // Option A: create a single assignment row marked assigned_to_all
      await query(
        `INSERT INTO quiz_assignments (quiz_id, teacher_id, student_id, class_id, assigned_to_all, assigned_at, due_at, is_active)
         VALUES ($1, $2, NULL, NULL, true, NOW(), $3, true)`,
        [quiz_id, session.userId, due_at || null]
      );
      return NextResponse.json({ success: true });
    }

    // Backwards compat: if class_id provided, allow assigning to class (legacy)
    if (class_id) {
      const access = await query(`SELECT id FROM teacher_classes WHERE teacher_id = $1 AND class_id = $2`, [session.userId, class_id]);
      if (access.length === 0) return NextResponse.json({ error: 'Access denied to this class' }, { status: 403 });
      await query(`INSERT INTO quiz_assignments (quiz_id, teacher_id, class_id, assigned_at, due_at, is_active) VALUES ($1, $2, $3, NOW(), $4, true)`, [quiz_id, session.userId, class_id, due_at || null]);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'No target provided. Use student_ids, assign_to_all, or class_id' }, { status: 400 });
  } catch (error) {
    console.error('Assign quiz error:', error);
    return NextResponse.json({ error: 'Failed to assign quiz' }, { status: 500 });
  }
}
