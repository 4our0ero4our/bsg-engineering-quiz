import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getOne } from "../../../../../lib/database";

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
        { status: 400 }
      );
    }

    // Find user in database
    const user = await getOne("SELECT * FROM admin_users WHERE username = ?", [
      username,
    ]);

    if (!user) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // For simplicity, we'll just return success
    // In production, you'd want to use JWT tokens or sessions
    return NextResponse.json(
      {
        success: true,
        message: "Login successful",
        user: { id: user.id, username: user.username },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
