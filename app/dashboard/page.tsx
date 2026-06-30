"use client";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";

const navItems = [
  { icon: "grid", label: "Overview", href: "/dashboard", active: true },
  { icon: "shield", label: "Setup 2FA", href: "/setup-totp" },
  { icon: "check", label: "Verify", href: "/verify-totp" },
  { icon: "book", label: "How It Works", href: "/how-it-works" },
];

function NavIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "grid":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
        </svg>
      );
    case "shield":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      );
    case "check":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "book":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
      );
    default:
      return null;
  }
}

export default function DashboardPage() {
  const [currentCode, setCurrentCode] = useState("------");
  const [timeLeft, setTimeLeft] = useState(30);
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState<{ email: string; name: string; isTotpEnabled: boolean } | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const fetchCode = useCallback(async () => {
    if (!userId) return;
    try {
      const res = await fetch("/api/totp/current", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json();
      if (data.code) setCurrentCode(data.code);
      if (data.remainingTime) setTimeLeft(data.remainingTime);
    } catch {
      setCurrentCode("------");
    }
  }, [userId]);

  useEffect(() => {
    const id = localStorage.getItem("userId");
    const userData = localStorage.getItem("user");
    if (id) setUserId(id);
    if (userData) setUser(JSON.parse(userData));
  }, []);

  useEffect(() => {
    if (userId) fetchCode();
    const interval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      setTimeLeft(30 - (now % 30));
      if (now % 30 === 0) fetchCode();
    }, 1000);
    return () => clearInterval(interval);
  }, [userId, fetchCode]);

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex">
      <aside className="hidden md:flex w-16 bg-white border-r border-gray-100 flex-col items-center py-4 flex-shrink-0">
        <div className="w-9 h-9 bg-gray-900 rounded-xl flex items-center justify-center text-white font-bold text-sm mb-8">
          T
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-icon ${item.active ? "active" : ""}`}
              title={item.label}
            >
              <NavIcon icon={item.icon} />
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-1">
          <Link href="/" className="sidebar-icon" title="Logout">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
            </svg>
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">My Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="btn-secondary text-sm"
            >
              {showDetails ? "Hide Details" : "Show Details"}
            </button>
            <div className="w-9 h-9 bg-purple-100 rounded-full flex items-center justify-center text-purple-700 font-semibold text-sm">
              {user?.name?.charAt(0) || user?.email?.charAt(0) || "U"}
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-auto">
          <div className="flex gap-6">
            <div className={`${showDetails ? "w-1/2" : "w-full"} transition-all duration-300`}>
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">ACTIVE SESSION</h2>
                  <span className="badge badge-green">Live</span>
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-card mb-5">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Current TOTP Code</p>
                    <div className="text-5xl font-mono font-bold tracking-widest text-gray-900">
                      {currentCode}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 mb-1">Time Remaining</p>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gray-900 rounded-full transition-all duration-1000"
                          style={{ width: `${(timeLeft / 30) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{timeLeft}s</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 pt-6 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Algorithm</p>
                    <p className="text-sm font-medium text-gray-900">HMAC-SHA1</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Period</p>
                    <p className="text-sm font-medium text-gray-900">30 seconds</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Digits</p>
                    <p className="text-sm font-medium text-gray-900">6</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Status</p>
                    <span className={`badge ${user?.isTotpEnabled ? "badge-green" : "badge-amber"}`}>
                      {user?.isTotpEnabled ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card mb-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/setup-totp"
                    className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Setup 2FA</p>
                      <p className="text-xs text-gray-500">Configure authenticator</p>
                    </div>
                  </Link>
                  <Link
                    href="/verify-totp"
                    className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Verify Code</p>
                      <p className="text-xs text-gray-500">Test your 2FA setup</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {showDetails && (
              <div className="w-1/2">
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card sticky top-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">DETAILS</h3>
                    <button
                      onClick={() => setShowDetails(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Account</p>
                      <p className="text-sm font-medium text-gray-900">{user?.email || "Not logged in"}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">TOTP Status</p>
                      <span className={`badge ${user?.isTotpEnabled ? "badge-green" : "badge-amber"}`}>
                        {user?.isTotpEnabled ? "Enabled" : "Not configured"}
                      </span>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-xs text-gray-400 mb-3">About TOTP</p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Time-based One-Time Passwords generate a new 6-digit code
                        every 30 seconds using HMAC-SHA1. Both your server and
                        authenticator app compute the same code independently.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-xs text-gray-400 mb-3">Security Features</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm text-gray-600">Constant-time comparison</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm text-gray-600">±1 time window tolerance</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm text-gray-600">10 backup codes generated</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
