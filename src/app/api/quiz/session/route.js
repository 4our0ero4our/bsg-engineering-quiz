import { NextResponse } from "next/server";
import { getData, runQuery, getOne } from "../../../../../lib/database";

export async function POST(request) {
  try {
    const { session_name, current_course } = await request.json();

    if (!session_name) {
      return NextResponse.json(
        { error: "Session name is required" },
        { status: 400 }
      );
    }

    const result = await runQuery(
      "INSERT INTO quiz_sessions (session_name, current_course, answered_questions) VALUES (?, ?, ?)",
      [session_name, current_course || null, JSON.stringify([])]
    );

    return NextResponse.json({
      success: true,
      message: "Quiz session created",
      session_id: result.id,
    });
  } catch (error) {
    console.error("Error creating quiz session:", error);
    return NextResponse.json(
      { error: "Failed to create quiz session" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const sessions = await getData(
      "SELECT * FROM quiz_sessions ORDER BY created_at DESC"
    );

    return NextResponse.json({
      success: true,
      sessions,
    });
  } catch (error) {
    console.error("Error fetching quiz sessions:", error);
    return NextResponse.json(
      { error: "Failed to fetch quiz sessions" },
      { status: 500 }
    );
  }
}
