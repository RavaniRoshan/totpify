import { NextRequest, NextResponse } from "next/server";
import { verifyTotp, getTimeRemaining } from "@/lib/totp";
import { findUserById } from "@/lib/store";

export async function POST(request: NextRequest) {
  try {
    const { userId, code } = await request.json();

    if (!userId || !code) {
      return NextResponse.json(
        { error: "User ID and code are required" },
        { status: 400 }
      );
    }

    const user = findUserById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (!user.totpSecret) {
      return NextResponse.json(
        { error: "TOTP not set up for this user" },
        { status: 400 }
      );
    }

    const valid = verifyTotp(user.totpSecret, code, 1);
    const remaining = getTimeRemaining();

    if (valid) {
      return NextResponse.json({
        success: true,
        valid: true,
        remainingTime: remaining,
        message: "Code is valid",
      });
    }

    return NextResponse.json({
      success: true,
      valid: false,
      remainingTime: remaining,
      message: "Invalid code",
    });
  } catch {
    return NextResponse.json(
      { error: "Verification failed" },
      { status: 500 }
    );
  }
}
