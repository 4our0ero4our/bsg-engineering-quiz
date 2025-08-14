import { NextResponse } from "next/server";
import db from "../../../../lib/database";
const { getData, runQuery } = db;

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const course = searchParams.get("course");

    let query = "SELECT * FROM questions";
    let params = [];

    if (course) {
      query += " WHERE course = ?";
      params.push(course);
    }

    query += " ORDER BY id";

    const questions = await getData(query, params);

    return NextResponse.json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error("Error fetching questions:", error);
    return NextResponse.json(
      { error: "Failed to fetch questions" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const {
      course,
      question_text,
      option_a,
      option_b,
      option_c,
      option_d,
      correct_answer,
      category,
      image_url,
    } = await request.json();

    if (
      !course ||
      !question_text ||
      !option_a ||
      !option_b ||
      !option_c ||
      !option_d ||
      !correct_answer
    ) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const result = await runQuery(
      "INSERT INTO questions (course, question_text, option_a, option_b, option_c, option_d, correct_answer, category, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        course,
        question_text,
        option_a,
        option_b,
        option_c,
        option_d,
        correct_answer,
        category || "theory",
        image_url || null,
      ]
    );

    return NextResponse.json({
      success: true,
      message: "Question added successfully",
      id: result.id,
    });
  } catch (error) {
    console.error("Error adding question:", error);
    return NextResponse.json(
      {
        error: "Failed to add question",
        details: String(error && error.message ? error.message : error),
      },
      { status: 500 }
    );
  }
}
