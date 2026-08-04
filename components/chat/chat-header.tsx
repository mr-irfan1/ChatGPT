"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { ChevronDown, HelpCircle, LogOut, User as UserIcon } from "lucide-react";

export function ChatHeader() {
  const { user, isLoading, signOut } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="w-full flex items-center justify-between px-5 py-4 bg-white dark:bg-[#0A0A0C] border-b border-transparent text-zinc-900 dark:text-zinc-100 select-none">
      {/* Top Left Logo Dropdown */}
      <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
        <div className="flex items-center gap-2 font-semibold text-[17px] tracking-tight">
          <svg
            className="w-5 h-5 fill-current"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5355-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9503a4.4992 4.4992 0 0 1-6.1408-1.6465zM2.3423 8.7909a4.4606 4.4606 0 0 1 2.3409-1.9673V12.45a.7759.7759 0 0 0 .3879.6765l5.8144 3.359-2.02 1.1686a.0758.0758 0 0 1-.071 0l-4.8303-2.7913A4.4944 4.4944 0 0 1 2.3423 8.791zm16.406 3.6599l-5.838-3.3685 2.02-1.1686a.0758.0758 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.682a.7853.7853 0 0 0-.4068-.6764zm2.91-4.1254l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V6.5163a.0804.0804 0 0 1 .0332-.0615l4.84-2.7914a4.4992 4.4992 0 0 1 6.6763 4.6598zM10.7412 11.996l3.0757-1.7755 3.0757 1.7755v3.551l-3.0757 1.7755-3.0757-1.7755z" />
          </svg>
          <span>ChatGPT</span>
        </div>
        <ChevronDown className="w-4 h-4 text-zinc-500" />
      </div>

      {/* Top Right Auth Header Controls */}
      <div className="flex items-center gap-3">
        {isLoading ? (
          <div className="w-16 h-8 bg-zinc-100 dark:bg-zinc-800 rounded-full animate-pulse" />
        ) : user ? (
          <div className="relative">
            <button
              onClick={() => setShowMenu((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-xs font-medium"
            >
              <div className="w-6 h-6 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black flex items-center justify-center font-semibold text-xs">
                {user.email?.[0].toUpperCase() || "U"}
              </div>
              <span className="max-w-[120px] truncate text-zinc-700 dark:text-zinc-300">
                {user.email}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#141416] rounded-2xl shadow-lg border border-zinc-200/80 dark:border-zinc-800 py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-800/80">
                  <p className="text-xs text-zinc-400">Signed in as</p>
                  <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    {user.email}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowMenu(false);
                    signOut();
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-xs text-red-600 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link
              href="/login"
              className="h-8 px-4 inline-flex items-center justify-center rounded-full bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 text-xs font-medium transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="h-8 px-4 inline-flex items-center justify-center rounded-full border border-zinc-200/90 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors"
            >
              Sign up
            </Link>
          </>
        )}

        <button
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 transition-colors"
          aria-label="Help"
        >
          <HelpCircle className="w-4 h-4 stroke-[1.75]" />
        </button>
      </div>
    </header>
  );
}
