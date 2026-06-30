import { NextRequest, NextResponse } from "next/server";
import { generateTotp, getTimeRemaining } from "@/lib/totp";
import { findUserById } from "@/lib/store";

export async function POST(request: NextRequest) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    const user = findUserById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (!user.totpSecret) {
      return NextResponse.json(
        { error: "TOTP not set up" },
        { status: 400 }
      );
    }

    const code = generateTotp(user.totpSecret);
    const remaining = getTimeRemaining();

    return NextResponse.json({
      success: true,
      code,
      remainingTime: remaining,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate code" },
      { status: 500 }
    );
  }
}
