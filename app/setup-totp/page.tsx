"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function SetupTotpPage() {
  const [secret, setSecret] = useState("");
  const [otpauthUrl, setOtpauthUrl] = useState("");
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [userId, setUserId] = useState("");

  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (id) setUserId(id);
  }, []);

  const handleSetup = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/totp/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json();

      if (data.secret) setSecret(data.secret);
      if (data.otpauthUrl) setOtpauthUrl(data.otpauthUrl);
      if (data.backupCodes) setBackupCodes(data.backupCodes);
      setDone(true);
    } catch (err) {
      console.error(err);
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
          <Link href="/setup-totp" className="sidebar-icon active" title="Setup 2FA">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </Link>
          <Link href="/verify-totp" className="sidebar-icon" title="Verify">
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
          <h1 className="text-xl font-semibold text-gray-900">Setup 2FA</h1>
          <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">
            Back to Dashboard
          </Link>
        </header>

        <main className="flex-1 p-8 overflow-auto">
          <div className="max-w-2xl mx-auto">
            {!done ? (
              <div className="bg-white border border-gray-100 rounded-2xl p-10 shadow-card text-center">
                <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  Generate Your TOTP Secret
                </h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">
                  Click below to generate a TOTP secret and QR code. You can then scan
                  it with Google Authenticator, Authy, or any TOTP-compatible app.
                </p>
                <button
                  onClick={handleSetup}
                  disabled={loading || !userId}
                  className="btn-primary"
                >
                  {loading ? "Generating..." : "Generate QR Code"}
                </button>
                {!userId && (
                  <p className="text-amber-600 text-sm mt-4">
                    Please register or login first.
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-5">
                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-card text-center">
                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 rounded-full px-4 py-1.5 mb-6 text-sm font-medium">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Secret Generated
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-6 inline-block mb-6 border border-gray-100">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(otpauthUrl)}`}
                      alt="TOTP QR Code"
                      className="w-48 h-48 rounded-xl"
                    />
                  </div>
                  <p className="text-sm text-gray-500">
                    Scan this QR code with your authenticator app
                  </p>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Secret Key</h3>
                  <code className="block bg-gray-50 border border-gray-100 px-4 py-3 rounded-xl text-gray-700 font-mono text-sm break-all">
                    {secret}
                  </code>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Backup Codes</h3>
                  <p className="text-sm text-gray-500 mb-4">Save these codes securely. Each can only be used once.</p>
                  <div className="grid grid-cols-2 gap-2">
                    {backupCodes.map((code, i) => (
                      <code
                        key={i}
                        className="bg-gray-50 border border-gray-100 px-3 py-2.5 rounded-xl text-gray-700 font-mono text-sm text-center"
                      >
                        {code}
                      </code>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link
                    href="/verify-totp"
                    className="btn-primary flex-1"
                  >
                    Verify Setup
                  </Link>
                  <Link
                    href="/dashboard"
                    className="btn-secondary flex-1"
                  >
                    Back to Dashboard
                  </Link>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
