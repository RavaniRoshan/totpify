import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <nav className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gray-900 rounded-xl flex items-center justify-center text-white font-bold text-sm">
            T
          </div>
          <span className="text-lg font-semibold text-gray-900">TOTPify</span>
        </div>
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

      <main className="max-w-6xl mx-auto px-8 py-24">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 mb-8 shadow-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            <span className="text-sm text-gray-600">RFC 6238 Compliant</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            Time-based
            <br />
            One-Time Passwords
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-10">
            A complete, modern TOTP authentication demo built to educate and
            demonstrate exactly how Time-based One-Time Passwords work under
            the hood.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/register"
              className="px-8 py-3.5 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-xl transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/how-it-works"
              className="px-8 py-3.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl transition-colors"
            >
              How It Works
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-20">
          <div className="bg-white border border-gray-100 rounded-2xl p-7 shadow-card card-hover">
            <div className="w-11 h-11 bg-purple-50 rounded-xl flex items-center justify-center mb-5">
              <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-gray-900 mb-2">Secure TOTP Engine</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              RFC 6238 compliant HMAC-SHA1 implementation with constant-time
              comparison and clock skew tolerance.
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-7 shadow-card card-hover">
            <div className="w-11 h-11 bg-pink-50 rounded-xl flex items-center justify-center mb-5">
              <svg className="w-5 h-5 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-gray-900 mb-2">Authenticator Apps</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Works with Google Authenticator, Authy, Microsoft Authenticator,
              and any TOTP-compatible app.
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-7 shadow-card card-hover">
            <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center mb-5">
              <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-gray-900 mb-2">Security First</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Never logs secrets, encrypted storage, rate limiting, and backup
              codes for account recovery.
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-10 shadow-card">
          <h2 className="text-xl font-semibold text-gray-900 mb-8 text-center">Built with modern technologies</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { name: "Next.js 15", desc: "App Router", color: "bg-gray-50" },
              { name: "TypeScript", desc: "Type Safe", color: "bg-blue-50" },
              { name: "Tailwind CSS", desc: "Modern UI", color: "bg-cyan-50" },
              { name: "Node Crypto", desc: "HMAC-SHA1", color: "bg-green-50" },
            ].map((item) => (
              <div key={item.name} className={`${item.color} rounded-xl p-5 text-center`}>
                <div className="font-semibold text-sm text-gray-900">{item.name}</div>
                <div className="text-xs text-gray-500 mt-1">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-100 py-8 text-center">
        <p className="text-sm text-gray-400">TOTPify — Built for educational purposes</p>
      </footer>
    </div>
  );
}
