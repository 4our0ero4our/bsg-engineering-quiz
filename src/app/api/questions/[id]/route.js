import { NextResponse } from "next/server";
import db from "../../../../../lib/database";
const { runQuery, getOne } = db;

export async function GET(request, { params }) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Question ID is required" },
        { status: 400 }
      );
    }

    const question = await getOne("SELECT * FROM questions WHERE id = ?", [id]);

    if (!question) {
      return NextResponse.json(
        { success: false, error: "Question not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      question,
    });
  } catch (error) {
    console.error("Error fetching question:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch question" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params;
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

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Question ID is required" },
        { status: 400 }
      );
    }

    // Validate required fields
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
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    // Check if question exists
    const existingQuestion = await getOne(
      "SELECT * FROM questions WHERE id = ?",
      [id]
    );

    if (!existingQuestion) {
      return NextResponse.json(
        { success: false, error: "Question not found" },
        { status: 404 }
      );
    }

    // Update the question
    await runQuery(
      `UPDATE questions SET 
        course = ?, 
        question_text = ?, 
        option_a = ?, 
        option_b = ?, 
        option_c = ?, 
        option_d = ?, 
        correct_answer = ?, 
        category = ?, 
        image_url = ?
       WHERE id = ?`,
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
        id,
      ]
    );

    return NextResponse.json({
      success: true,
      message: "Question updated successfully",
    });
  } catch (error) {
    console.error("Error updating question:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update question" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Question ID is required" },
        { status: 400 }
      );
    }

    // Check if question exists (optional, but good practice)
    const existingQuestion = await getOne(
      "SELECT * FROM questions WHERE id = ?",
      [id]
    );

    if (!existingQuestion) {
      return NextResponse.json(
        { success: false, error: "Question not found" },
        { status: 404 }
      );
    }

    // Delete the question
    await runQuery("DELETE FROM questions WHERE id = ?", [id]);

    return NextResponse.json({
      success: true,
      message: "Question deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting question:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete question" },
      { status: 500 }
    );
  }
}
