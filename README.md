<div align="center">

# TOTPify

**A complete, modern TOTP authentication demo built to educate and demonstrate exactly how Time-based One-Time Passwords work under the hood.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

[Quick Start](#-quick-start) · [Features](#-features) · [How It Works](#-how-it-works) · [Tech Stack](#-tech-stack) · [API Reference](#-api-reference)

</div>

---

## About

TOTPify is a fully functional, self-hosted two-factor authentication system that implements [RFC 6238](https://datatracker.ietf.org/doc/html/rfc6238) — the industry standard for Time-based One-Time Passwords. Built for developers, security enthusiasts, and anyone who wants to understand how 2FA actually works.

Unlike most 2FA libraries that abstract away the internals, TOTPify exposes every step of the process — from secret generation and QR code creation to HMAC-SHA1 computation and code verification — all in a clean, modern UI you can explore interactively.

## Features

| Feature | Description |
|---------|-------------|
| RFC 6238 Compliant | Full TOTP implementation using HMAC-SHA1 with configurable time steps |
| QR Code Generation | Scan-to-setup with otpauth:// URI encoding for any authenticator app |
| Live TOTP Display | Real-time code generation with visual countdown timer |
| Backup Codes | 10 one-time-use recovery codes generated per account |
| Clock Skew Tolerance | ±1 time window verification handles device clock drift |
| Constant-Time Comparison | Timing-safe code verification prevents side-channel attacks |
| In-Memory Store | Zero-dependency demo — no database required to run |
| Two-Panel Auth UI | Clean, modern login and registration with split-panel design |

## How It Works

TOTP is an extension of HOTP (HMAC-based One-Time Password) that adds a time factor:

1. **Secret Generation** — Server generates a cryptographically random 160-bit secret
2. **QR Transfer** — Secret is Base32-encoded into an `otpauth://` URI and rendered as a QR code
3. **Code Generation** — Both server and app compute `HMAC-SHA1(secret, floor(time / 30))` independently
4. **Verification** — Server recomputes the code and performs constant-time comparison with a ±1 window

<div align="center">

```
Server                              Authenticator App
  │                                        │
  │  Secret (shared)                       │  Secret (shared)
  │       │                                │       │
  ▼       ▼                                ▼       ▼
  HMAC(secret, counter)              HMAC(secret, counter)
  │                                    │
  ▼                                    ▼
  6-digit code                    6-digit code
  │                                    │
  └──────────── Compare ───────────────┘
```

</div>

## Quick Start

```bash
# Clone the repository
git clone https://github.com/your-username/totpify.git
cd totpify

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

That's it — no database, no environment variables, no configuration needed.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.4
- **Crypto:** Node.js `crypto` module (HMAC-SHA1)
- **Storage:** In-memory (demo mode)
- **QR Codes:** External API (no server-side dependency)

## Project Structure

```
totpify/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts      # POST /api/auth/login
│   │   │   └── register/route.ts   # POST /api/auth/register
│   │   └── totp/
│   │       ├── setup/route.ts      # POST /api/totp/setup
│   │       ├── verify/route.ts     # POST /api/totp/verify
│   │       └── current/route.ts    # POST /api/totp/current
│   ├── dashboard/page.tsx          # Live TOTP dashboard
│   ├── how-it-works/page.tsx       # Educational walkthrough
│   ├── login/page.tsx              # Two-panel login
│   ├── register/page.tsx           # Two-panel registration
│   ├── setup-totp/page.tsx         # QR code setup flow
│   ├── verify-totp/page.tsx        # Code verification
│   ├── globals.css                 # Tailwind + design tokens
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Landing page
├── lib/
│   ├── totp.ts                     # TOTP engine (RFC 6238)
│   ├── auth.ts                     # Auth helpers
│   └── store.ts                    # In-memory user store
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## API Reference

| Endpoint | Method | Body | Description |
|----------|--------|------|-------------|
| `/api/auth/register` | POST | `{ email, password, name? }` | Create a new user |
| `/api/auth/login` | POST | `{ email, password }` | Authenticate user |
| `/api/totp/setup` | POST | `{ userId }` | Generate TOTP secret + QR |
| `/api/totp/verify` | POST | `{ userId, code }` | Verify a TOTP code |
| `/api/totp/current` | POST | `{ userId }` | Get current live code |

## Security

- **No secrets are logged** — TOTP secrets and codes are never written to logs
- **Constant-time comparison** — Prevents timing attacks during code verification
- **Clock skew handling** — ±1 time window (30 seconds each way) accommodates device drift
- **Backup codes** — 10 one-time-use codes for account recovery
- **bcrypt hashing** — Passwords are hashed with salt rounds = 12

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">

Built with care for the developer community.

</div>
