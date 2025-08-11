import { NextResponse } from "next/server";
import { runQuery, getOne } from "../../../../../lib/database";

export async function POST(request) {
  try {
    const { session_id, question_id, selected_answer } = await request.json();

    if (!session_id || !question_id || !selected_answer) {
      return NextResponse.json(
        { error: "Session ID, question ID, and selected answer are required" },
        { status: 400 }
      );
    }

    // Get current session
    const session = await getOne("SELECT * FROM quiz_sessions WHERE id = ?", [
      session_id,
    ]);

    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    // Parse answered questions
    let answeredQuestions = [];
    try {
      answeredQuestions = JSON.parse(session.answered_questions || "[]");
    } catch (e) {
      answeredQuestions = [];
    }

    // Check if question already answered
    const existingAnswer = answeredQuestions.find(
      (q) => q.question_id === question_id
    );
    if (existingAnswer) {
      return NextResponse.json(
        { error: "Question already answered" },
        { status: 400 }
      );
    }

    // Add new answer
    answeredQuestions.push({
      question_id: parseInt(question_id),
      selected_answer,
      answered_at: new Date().toISOString(),
    });

    // Update session
    await runQuery(
      "UPDATE quiz_sessions SET answered_questions = ? WHERE id = ?",
      [JSON.stringify(answeredQuestions), session_id]
    );

    return NextResponse.json({
      success: true,
      message: "Answer recorded successfully",
    });
  } catch (error) {
    console.error("Error recording answer:", error);
    return NextResponse.json(
      { error: "Failed to record answer" },
      { status: 500 }
    );
  }
}
