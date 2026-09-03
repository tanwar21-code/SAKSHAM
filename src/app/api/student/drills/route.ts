import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== 'student') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const drills = await query(
      `SELECT d.id, d.title, d.instructions, d.scheduled_at,
              dis.name as disaster_name, dis.icon,
              COALESCE(dp.participated, false) as participated,
              dp.score as participation_score
       FROM drills d
       JOIN disasters dis ON dis.id = d.disaster_id
       LEFT JOIN drill_participants dp ON dp.drill_id = d.id AND dp.student_id = $1
       WHERE (
         d.assigned_to_all = true
         OR d.student_id = $1
         OR (d.class_id IS NOT NULL AND EXISTS (SELECT 1 FROM student_classes sc WHERE sc.class_id = d.class_id AND sc.student_id = $1 AND sc.is_current = true))
       )
       ORDER BY d.scheduled_at DESC NULLS LAST, d.created_at DESC`,
      [session.userId]
    );

    return NextResponse.json({ drills });
  } catch (error) {
    console.error('Student drills error:', error);
    return NextResponse.json({ error: 'Failed to load drills' }, { status: 500 });
  }
}
