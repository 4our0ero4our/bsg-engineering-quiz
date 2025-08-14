import { NextResponse } from "next/server";
import { getData } from "../../../../../lib/database";

export async function GET() {
  try {
    // Get all quiz sessions with detailed information
    const sessions = await getData(`
      SELECT 
        id,
        session_name,
        current_course,
        answered_questions,
        clicked_questions,
        is_finalist_mode,
        created_at,
        (SELECT COUNT(*) FROM json_each(answered_questions)) as answered_count,
        (SELECT COUNT(*) FROM json_each(clicked_questions)) as clicked_count
      FROM quiz_sessions 
      ORDER BY created_at DESC
    `);

    // Parse JSON fields
    const parsedSessions = sessions.map((session) => ({
      ...session,
      answered_questions: JSON.parse(session.answered_questions || "[]"),
      clicked_questions: JSON.parse(session.clicked_questions || "[]"),
    }));

    return NextResponse.json({
      success: true,
      sessions: parsedSessions,
      total_sessions: parsedSessions.length,
    });
  } catch (error) {
    console.error("Error fetching quiz sessions:", error);
    return NextResponse.json(
      { error: "Failed to fetch quiz sessions" },
      { status: 500 }
    );
  }
}
