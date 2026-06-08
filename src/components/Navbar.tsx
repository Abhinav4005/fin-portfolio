"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

interface NavbarProps {
  userEmail?: string;
}

export default function Navbar({ userEmail }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [loggingOut, setLoggingOut] = useState(false);
  const [email, setEmail] = useState<string>(userEmail ?? "");

  useEffect(() => {
    if (userEmail) return;

    fetch("/api/user")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error();
      })
      .then((data) => {
        if (data.email) setEmail(data.email);
      })
      .catch(() => {
        console.error("Failed to fetch user");
      });
  }, [userEmail]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/logout", {
        method: "POST",
        redirect: "manual",
      });
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      setLoggingOut(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/80 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-black font-extrabold text-lg shadow-md shadow-teal-500/10">
          F
        </div>
        <span className="text-xl font-bold tracking-tight text-white">
          Fin<span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">App</span>
        </span>
      </div>

      <div className="flex items-center gap-6">
        <Link
          href="/dashboard"
          className={`text-sm font-medium transition duration-200 hover:text-teal-400 ${pathname === "/dashboard"
            ? "text-teal-400 font-semibold"
            : "text-zinc-400"
            }`}
        >
          Dashboard
        </Link>
        <Link
          href="/news"
          className={`text-sm font-medium transition duration-200 hover:text-teal-400 ${pathname === "/news"
            ? "text-teal-400 font-semibold"
            : "text-zinc-400"
            }`}
        >
          Market News
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3.5 py-1.5 rounded-full text-zinc-300 text-xs">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
          <span className="font-mono">{email}</span>
        </div>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="relative inline-flex items-center justify-center rounded-lg border border-red-950 bg-red-950/20 px-4 py-1.5 text-xs font-semibold text-red-400 transition-all hover:bg-red-900/40 hover:text-red-200 cursor-pointer disabled:opacity-50"
        >
          {loggingOut ? "Signing out..." : "Logout"}
        </button>
      </div>
    </nav>
  );
}