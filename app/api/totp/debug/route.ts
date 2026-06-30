import { NextRequest, NextResponse } from "next/server";
import { generateTotp, verifyTotp, getTimeRemaining } from "@/lib/totp";

export async function POST(request: NextRequest) {
  try {
    const { secret, currentTime } = await request.json();

    if (!secret) {
      return NextResponse.json(
        { error: "Secret key is required" },
        { status: 400 }
      );
    }

    const now = currentTime || Date.now();
    const timeStep = 30;
    const counter = Math.floor(now / 1000 / timeStep);
    const code = generateTotp(secret, timeStep);
    const remaining = getTimeRemaining(timeStep);

    return NextResponse.json({
      success: true,
      code,
      counter,
      remainingTime: remaining,
      message: "Current TOTP code",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate code" },
      { status: 500 }
    );
  }
}
