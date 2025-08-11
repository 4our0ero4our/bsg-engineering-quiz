import { NextResponse } from "next/server";
import { runQuery } from "../../../../../../lib/database";

export async function POST(request, { params }) {
  try {
    const { id } = params;
    const { name, email, department } = await request.json();

    if (!name || !email || !department) {
      return NextResponse.json(
        { error: "Name, email, and department are required" },
        { status: 400 }
      );
    }

    const result = await runQuery(
      "INSERT INTO event_registrations (event_id, name, email, department) VALUES (?, ?, ?, ?)",
      [parseInt(id), name, email, department]
    );

    return NextResponse.json({
      success: true,
      message: "Registration successful",
      id: result.id,
    });
  } catch (error) {
    console.error("Error registering for event:", error);
    return NextResponse.json(
      { error: "Failed to register for event" },
      { status: 500 }
    );
  }
}
