import { NextResponse } from "next/server";
import { getData } from "../../../../lib/database";

export async function GET() {
  try {
    const founders = await getData(
      "SELECT * FROM founders ORDER BY order_index"
    );

    return NextResponse.json({
      success: true,
      founders,
    });
  } catch (error) {
    console.error("Error fetching founders:", error);
    return NextResponse.json(
      { error: "Failed to fetch founders" },
      { status: 500 }
    );
  }
}
