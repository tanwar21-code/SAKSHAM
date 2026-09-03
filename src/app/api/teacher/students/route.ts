import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== 'teacher') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const url = new URL(request.url);
    const q = url.searchParams.get('q') || '';
    const page = Number(url.searchParams.get('page') || '1');
    const perPage = Math.min(Number(url.searchParams.get('per_page') || '20'), 200);
    const readiness_lt = url.searchParams.get('readiness_lt'); // e.g. 60 or 40
    const sort = url.searchParams.get('sort') || 'readiness_desc';

    const offset = (Math.max(page, 1) - 1) * perPage;

    // Build WHERE clauses
    const whereClauses: string[] = ['s.institution_id = $1'];
    const params: unknown[] = [session.institutionId];

    if (q) {
      params.push(`%${q}%`);
      whereClauses.push(`(s.full_name ILIKE $${params.length} OR s.roll_number ILIKE $${params.length})`);
    }
    if (readiness_lt) {
      params.push(Number(readiness_lt));
      whereClauses.push(`COALESCE(rs.overall_score,0) < $${params.length}`);
    }

    let orderBy = 'COALESCE(rs.overall_score,0) DESC';
    if (sort === 'readiness_asc') orderBy = 'COALESCE(rs.overall_score,0) ASC';
    if (sort === 'name_asc') orderBy = 's.full_name ASC';
    if (sort === 'name_desc') orderBy = 's.full_name DESC';

    // Get total count
    const countSql = `SELECT COUNT(*) as count
      FROM students s
      LEFT JOIN readiness_scores rs ON rs.student_id = s.id
      WHERE ${whereClauses.join(' AND ')}`;
    const countRes = await query<{ count: string }>(countSql, params);
    const total = Number(countRes[0]?.count || 0);

    // Fetch page
    params.push(perPage);
    params.push(offset);
    const sql = `SELECT s.id as student_id, s.full_name, s.roll_number,
        COALESCE(rs.overall_score, 0) as readiness_score,
        COALESCE(rs.readiness_level, 'Needs Practice') as readiness_level
      FROM students s
      LEFT JOIN readiness_scores rs ON rs.student_id = s.id
      WHERE ${whereClauses.join(' AND ')}
      ORDER BY ${orderBy}
      LIMIT $${params.length - 1} OFFSET $${params.length}`;

    const students = await query(sql, params);

    return NextResponse.json({ students, total, page, perPage });
  } catch (error) {
    console.error('Teacher students error:', error);
    return NextResponse.json({ error: 'Failed to load students' }, { status: 500 });
  }
}
