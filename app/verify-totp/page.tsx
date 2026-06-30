"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function VerifyTotpPage() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState("");

  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (id) setUserId(id);
  }, []);

  const handleVerify = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/totp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, code }),
      });
      const data = await res.json();
      setResult({
        valid: data.valid,
        message: data.valid
          ? "Code is valid! 2FA is working correctly."
          : "Invalid code. Please try again.",
      });
    } catch {
      setResult({ valid: false, message: "An error occurred." });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex">
      <aside className="hidden md:flex w-16 bg-white border-r border-gray-100 flex-col items-center py-4 flex-shrink-0">
        <Link href="/dashboard" className="w-9 h-9 bg-gray-900 rounded-xl flex items-center justify-center text-white font-bold text-sm mb-8">
          T
        </Link>
        <nav className="flex flex-col gap-1 flex-1">
          <Link href="/dashboard" className="sidebar-icon" title="Overview">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
          </Link>
          <Link href="/setup-totp" className="sidebar-icon" title="Setup 2FA">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </Link>
          <Link href="/verify-totp" className="sidebar-icon active" title="Verify">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </Link>
          <Link href="/how-it-works" className="sidebar-icon" title="How It Works">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </Link>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
          <h1 className="text-xl font-semibold text-gray-900">Verify Code</h1>
          <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">
            Back to Dashboard
          </Link>
        </header>

        <main className="flex-1 p-8 overflow-auto">
          <div className="max-w-lg mx-auto">
            <div className="bg-white border border-gray-100 rounded-2xl p-10 shadow-card">
              <div className="text-center mb-8">
                <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Enter your code</h2>
                <p className="text-sm text-gray-500">
                  Open your authenticator app and enter the 6-digit code
                </p>
              </div>

              <div className="mb-6">
                <input
                  type="text"
                  value={code}
                  onChange={(e) =>
                    setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-center text-3xl font-mono tracking-[0.5em] text-gray-900 placeholder-gray-300 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 transition-all"
                  placeholder="000000"
                  maxLength={6}
                />
              </div>

              <button
                onClick={handleVerify}
                disabled={loading || code.length !== 6 || !userId}
                className="btn-primary w-full mb-4"
              >
                {loading ? "Verifying..." : "Verify Code"}
              </button>

              {result && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium text-center ${
                    result.valid
                      ? "bg-green-50 border border-green-100 text-green-700"
                      : "bg-red-50 border border-red-100 text-red-600"
                  }`}
                >
                  {result.message}
                </div>
              )}
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/dashboard"
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                ← Back to Dashboard
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
