import { NextResponse } from "next/server";
import { getData, runQuery, getOne } from "../../../../../lib/database";

export async function POST(request) {
  try {
    const {
      session_name,
      current_course,
      answered_questions,
      clicked_questions,
      current_question_id,
      time_left,
      is_timer_active,
      timer_started_at,
    } = await request.json();

    if (!session_name) {
      return NextResponse.json(
        { error: "Session name is required" },
        { status: 400 }
      );
    }

    // Check if session already exists
    const existingSession = await getOne(
      "SELECT * FROM quiz_sessions WHERE session_name = ?",
      [session_name]
    );

    if (existingSession) {
      // Update existing session
      await runQuery(
        "UPDATE quiz_sessions SET current_course = ?, answered_questions = ?, clicked_questions = ?, current_question_id = ?, time_left = ?, is_timer_active = ?, timer_started_at = ? WHERE session_name = ?",
        [
          current_course || existingSession.current_course,
          JSON.stringify(answered_questions || []),
          JSON.stringify(clicked_questions || []),
          current_question_id || null,
          time_left !== undefined ? time_left : existingSession.time_left || 30,
          is_timer_active !== undefined
            ? is_timer_active
            : existingSession.is_timer_active || 0,
          timer_started_at || null,
          session_name,
        ]
      );
    } else {
      // Create new session
      await runQuery(
        "INSERT INTO quiz_sessions (session_name, current_course, answered_questions, clicked_questions, current_question_id, time_left, is_timer_active, timer_started_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [
          session_name,
          current_course || null,
          JSON.stringify(answered_questions || []),
          JSON.stringify(clicked_questions || []),
          current_question_id || null,
          time_left !== undefined ? time_left : 30,
          is_timer_active !== undefined ? is_timer_active : 0,
          timer_started_at || null,
        ]
      );
    }

    return NextResponse.json({
      success: true,
      message: "Quiz session updated",
    });
  } catch (error) {
    console.error("Error updating quiz session:", error);
    return NextResponse.json(
      { error: "Failed to update quiz session" },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const session_name = searchParams.get("session_name");

    if (session_name) {
      // Get specific session
      const session = await getOne(
        "SELECT * FROM quiz_sessions WHERE session_name = ?",
        [session_name]
      );

      if (!session) {
        return NextResponse.json(
          { error: "Session not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        session: {
          ...session,
          answered_questions: JSON.parse(session.answered_questions || "[]"),
          clicked_questions: JSON.parse(session.clicked_questions || "[]"),
          time_left: session.time_left || 30,
          is_timer_active: session.is_timer_active || 0,
        },
      });
    } else {
      // Get all sessions
      const sessions = await getData(
        "SELECT * FROM quiz_sessions ORDER BY created_at DESC"
      );

      return NextResponse.json({
        success: true,
        sessions: sessions.map((session) => ({
          ...session,
          answered_questions: JSON.parse(session.answered_questions || "[]"),
          clicked_questions: JSON.parse(session.clicked_questions || "[]"),
          time_left: session.time_left || 30,
          is_timer_active: session.is_timer_active || 0,
        })),
      });
    }
  } catch (error) {
    console.error("Error fetching quiz sessions:", error);
    return NextResponse.json(
      { error: "Failed to fetch quiz sessions" },
      { status: 500 }
    );
  }
}
