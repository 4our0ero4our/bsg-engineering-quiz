import { NextResponse } from "next/server";
import { getData, runQuery } from "../../../../lib/database";

export async function GET() {
  try {
    const events = await getData(
      "SELECT * FROM events ORDER BY event_date DESC"
    );

    return NextResponse.json({
      success: true,
      events,
    });
  } catch (error) {
    console.error("Error fetching events:", error);
    return NextResponse.json(
      { error: "Failed to fetch events" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { title, description, event_date } = await request.json();

    if (!title || !description || !event_date) {
      return NextResponse.json(
        { error: "Title, description, and event date are required" },
        { status: 400 }
      );
    }

    const result = await runQuery(
      "INSERT INTO events (title, description, event_date) VALUES (?, ?, ?)",
      [title, description, event_date]
    );

    return NextResponse.json({
      success: true,
      message: "Event created successfully",
      id: result.id,
    });
  } catch (error) {
    console.error("Error creating event:", error);
    return NextResponse.json(
      { error: "Failed to create event" },
      { status: 500 }
    );
  }
}
