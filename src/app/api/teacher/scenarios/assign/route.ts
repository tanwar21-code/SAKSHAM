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
    const { scenario_id, class_id, student_ids, assign_to_all, due_at } = body;
    if (!scenario_id) return NextResponse.json({ error: 'scenario_id is required' }, { status: 400 });

    if (Array.isArray(student_ids) && student_ids.length > 0) {
      const students = await query(`SELECT id FROM students WHERE id = ANY($1) AND institution_id = $2`, [student_ids, session.institutionId]);
      if (students.length !== student_ids.length) {
        return NextResponse.json({ error: 'One or more selected students are invalid or not in your institution' }, { status: 403 });
      }

      for (const sid of student_ids) {
        await query(
          `INSERT INTO scenario_assignments (scenario_id, teacher_id, student_id, class_id, assigned_to_all, assigned_at, due_at, is_active)
           VALUES ($1, $2, $3, NULL, false, NOW(), $4, true)`,
          [scenario_id, session.userId, sid, due_at || null]
        );
      }

      return NextResponse.json({ success: true });
    }

    if (assign_to_all) {
      await query(
        `INSERT INTO scenario_assignments (scenario_id, teacher_id, student_id, class_id, assigned_to_all, assigned_at, due_at, is_active)
         VALUES ($1, $2, NULL, NULL, true, NOW(), $3, true)`,
        [scenario_id, session.userId, due_at || null]
      );
      return NextResponse.json({ success: true });
    }

    // Backwards compat: class_id
    if (class_id) {
      const access = await query(`SELECT id FROM teacher_classes WHERE teacher_id = $1 AND class_id = $2`, [session.userId, class_id]);
      if (access.length === 0) return NextResponse.json({ error: 'Access denied to this class' }, { status: 403 });
      await query(`INSERT INTO scenario_assignments (scenario_id, teacher_id, class_id, assigned_at, due_at, is_active) VALUES ($1, $2, $3, NOW(), $4, true)`, [scenario_id, session.userId, class_id, due_at || null]);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'No target provided. Use student_ids, assign_to_all, or class_id' }, { status: 400 });
  } catch (error) {
    console.error('Assign scenario error:', error);
    return NextResponse.json({ error: 'Failed to assign scenario' }, { status: 500 });
  }
}
