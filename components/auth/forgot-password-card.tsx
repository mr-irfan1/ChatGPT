"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export function ForgotPasswordCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-[420px] mx-auto"
    >
      <div className="bg-white dark:bg-[#121214] rounded-3xl p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-zinc-100/80 dark:border-zinc-800/80 space-y-6">
        {/* Title & Subtitle */}
        <div className="text-center pt-1 pb-1 space-y-1.5">
          <h1 className="text-[24px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Forgot password
          </h1>
          <p className="text-[13.5px] text-zinc-500 dark:text-zinc-400 font-normal leading-relaxed px-2">
            Enter your registered email address and we&apos;ll send you a link to reset your password.
          </p>
        </div>

        {/* Email Input & Submit */}
        <ForgotPasswordForm />

        {/* Links Row */}
        <div className="flex items-center justify-center gap-1.5 text-[13px] pt-1">
          <span className="text-zinc-500 dark:text-zinc-400">Remember your password?</span>
          <Link
            href="/login"
            className="text-[#6E6ADE] hover:text-[#5B57CB] dark:text-[#8E8BFA] dark:hover:text-[#AAA7FF] hover:underline transition-colors font-medium"
          >
            Log in
          </Link>
        </div>

        {/* Footer Links */}
        <div className="pt-3 text-center">
          <div className="inline-flex items-center justify-center gap-2 text-[12px] text-zinc-400 dark:text-zinc-500 font-normal">
            <a
              href="#terms"
              className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            >
              Terms of Use
            </a>
            <span>|</span>
            <a
              href="#privacy"
              className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
