import { NextResponse } from "next/server";
import { getData } from "../../../../lib/database";

export async function GET() {
  try {
    const reviews = await getData(
      "SELECT * FROM reviews ORDER BY created_at DESC"
    );

    return NextResponse.json({
      success: true,
      reviews,
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json(
      { error: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}
