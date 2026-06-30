import Link from "next/link";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <nav className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gray-900 rounded-xl flex items-center justify-center text-white font-bold text-sm">
            T
          </div>
          <span className="text-lg font-semibold text-gray-900">TOTPify</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-xl transition-colors"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="px-5 py-2.5 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-xl transition-colors"
          >
            Get started
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 mb-6 shadow-sm">
            <span className="text-sm text-gray-600">Deep Dive</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            How TOTP Works
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Time-based One-Time Passwords are an open standard defined by RFC 6238.
            Here&apos;s a deep dive into the cryptographic mechanism.
          </p>
        </div>

        <div className="space-y-5">
          {[
            {
              num: "01",
              title: "Shared Secret Generation",
              desc: "When you set up 2FA, the server generates a cryptographically random 20-byte secret (160 bits). This secret is shared between the server and your authenticator app — it never leaves the server or your device.",
              color: "bg-purple-50 text-purple-600",
            },
            {
              num: "02",
              title: "QR Code Transfer",
              desc: "The secret is encoded as a Base32 string and embedded in an otpauth:// URI. A QR code is generated from this URI, allowing your authenticator app to scan and store it securely.",
              color: "bg-pink-50 text-pink-600",
            },
            {
              num: "03",
              title: "Code Generation",
              desc: "Both the server and your app compute the current Unix time divided by 30 (the time step), combine it with the shared secret using HMAC-SHA1, and extract a 6-digit code from the result.",
              color: "bg-green-50 text-green-600",
            },
            {
              num: "04",
              title: "Verification",
              desc: "When you enter the code, the server recomputes it using the stored secret and the current time. A constant-time comparison ensures the codes match. The server also checks a ±1 time window to handle clock drift.",
              color: "bg-amber-50 text-amber-600",
            },
          ].map((step) => (
            <div
              key={step.num}
              className="bg-white border border-gray-100 rounded-2xl p-8 shadow-card card-hover"
            >
              <div className="flex items-start gap-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 ${step.color}`}>
                  {step.num}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h2>
                  <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/register"
            className="inline-flex px-8 py-3.5 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-xl transition-colors"
          >
            Try It Yourself
          </Link>
        </div>
      </main>
    </div>
  );
}
