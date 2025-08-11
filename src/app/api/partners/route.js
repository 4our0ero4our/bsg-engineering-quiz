import { NextResponse } from "next/server";
import { getData } from "../../../../lib/database";

export async function GET() {
  try {
    const partners = await getData(
      "SELECT * FROM partners ORDER BY order_index"
    );

    return NextResponse.json({
      success: true,
      partners,
    });
  } catch (error) {
    console.error("Error fetching partners:", error);
    return NextResponse.json(
      { error: "Failed to fetch partners" },
      { status: 500 }
    );
  }
}
