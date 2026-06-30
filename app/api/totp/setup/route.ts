import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { generateSecret, getOtpauthUrl } from "@/lib/totp";
import { findUserById, updateUser } from "@/lib/store";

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

    const secret = generateSecret(20);
    const issuer = "TOTPify";
    const accountName = user.email;
    const otpauthUrl = getOtpauthUrl(secret, issuer, accountName);

    const backupCodes = Array.from({ length: 10 }, () =>
      crypto.randomBytes(4).toString("hex").toUpperCase()
    );

    updateUser(userId, {
      totpSecret: secret,
      isTotpEnabled: true,
      backupCodes,
    });

    return NextResponse.json({
      success: true,
      secret,
      otpauthUrl,
      backupCodes,
      message: "Scan the QR code with your authenticator app",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate TOTP secret" },
      { status: 500 }
    );
  }
}
