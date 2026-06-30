import bcrypt from "bcryptjs";
import crypto from "crypto";
import { generateSecret, getOtpauthUrl } from "./totp";
import { createUser, findUserById, findUserByEmail, updateUser } from "./store";

export async function registerUser(
  email: string,
  password: string,
  name?: string
) {
  const existing = findUserByEmail(email);
  if (existing) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(password, 12);
  const userId = crypto.randomUUID();
  const user = createUser(userId, email, hashedPassword, name || email);

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    isTotpEnabled: user.isTotpEnabled,
  };
}

export async function loginUser(email: string, password: string) {
  const user = findUserByEmail(email);
  if (!user) throw new Error("Invalid credentials");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Invalid credentials");

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    isTotpEnabled: user.isTotpEnabled,
  };
}

export function setupTotp(userId: string) {
  const user = findUserById(userId);
  if (!user) throw new Error("User not found");

  const secret = generateSecret(20);
  const otpauthUrl = getOtpauthUrl(secret, "TOTPify", user.email);
  const backupCodes = Array.from({ length: 10 }, () =>
    crypto.randomBytes(4).toString("hex").toUpperCase()
  );

  updateUser(userId, {
    totpSecret: secret,
    isTotpEnabled: true,
    backupCodes,
  });

  return { secret, otpauthUrl, backupCodes };
}
