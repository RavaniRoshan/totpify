import crypto from "crypto";

const BASE32_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function generateSecret(bytes = 20): string {
  const buffer = crypto.randomBytes(bytes);
  return base32Encode(buffer);
}

export function base32Encode(buffer: Buffer): string {
  let bits = "";
  for (const byte of buffer) {
    bits += byte.toString(2).padStart(8, "0");
  }
  let result = "";
  for (let i = 0; i < bits.length; i += 5) {
    const chunk = bits.slice(i, i + 5).padEnd(5, "0");
    result += BASE32_CHARS[parseInt(chunk, 2)];
  }
  return result;
}

export function base32Decode(input: string): Buffer {
  const str = input.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = "";
  for (const char of str) {
    const val = BASE32_CHARS.indexOf(char);
    if (val === -1) throw new Error("Invalid base32 character: " + char);
    bits += val.toString(2).padStart(5, "0");
  }
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    bytes.push(parseInt(bits.slice(i, i + 8), 2));
  }
  return Buffer.from(bytes);
}

function intToBytes(num: number): Buffer {
  const buf = Buffer.alloc(8);
  let tmp = num;
  for (let i = 7; i >= 0; i--) {
    buf[i] = tmp & 0xff;
    tmp = Math.floor(tmp / 256);
  }
  return buf;
}

export function generateTotp(secret: string, timeStep = 30, digits = 6): string {
  const key = base32Decode(secret);
  const counter = Math.floor(Date.now() / 1000 / timeStep);
  const counterBytes = intToBytes(counter);
  const hmac = crypto.createHmac("sha1", key).update(counterBytes).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);
  const otp = binary % Math.pow(10, digits);
  return otp.toString().padStart(digits, "0");
}

export function verifyTotp(
  secret: string,
  code: string,
  window = 1,
  timeStep = 30,
  digits = 6
): boolean {
  const key = base32Decode(secret);
  const now = Math.floor(Date.now() / 1000);

  for (let i = -window; i <= window; i++) {
    const counter = Math.floor(now / timeStep) + i;
    const counterBytes = intToBytes(counter);
    const hmac = crypto.createHmac("sha1", key).update(counterBytes).digest();
    const offset = hmac[hmac.length - 1] & 0x0f;
    const binary =
      ((hmac[offset] & 0x7f) << 24) |
      ((hmac[offset + 1] & 0xff) << 16) |
      ((hmac[offset + 2] & 0xff) << 8) |
      (hmac[offset + 3] & 0xff);
    const otp = binary % Math.pow(10, digits);
    const expected = otp.toString().padStart(digits, "0");

    if (timingSafeEqual(code, expected)) {
      return true;
    }
  }
  return false;
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

export function getTimeRemaining(timeStep = 30): number {
  return timeStep - (Math.floor(Date.now() / 1000) % timeStep);
}

export function getOtpauthUrl(
  secret: string,
  issuer: string,
  accountName: string
): string {
  return `otpauth://totp/${encodeURIComponent(issuer)}:${encodeURIComponent(
    accountName
  )}?secret=${secret}&issuer=${encodeURIComponent(
    issuer
  )}&algorithm=SHA1&digits=6&period=30`;
}
