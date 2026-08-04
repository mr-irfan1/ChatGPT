"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LoginForm } from "@/components/auth/login-form";
import { SocialLoginButton } from "@/components/auth/social-login-button";
import { GithubLoginButton } from "@/components/auth/github-login-button";

export function LoginCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-[420px] mx-auto"
    >
      <div className="bg-white dark:bg-[#121214] rounded-3xl p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-zinc-100/80 dark:border-zinc-800/80 space-y-6">
        {/* Title */}
        <div className="text-center pt-1 pb-2">
          <h1 className="text-[24px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Log in
          </h1>
        </div>

        {/* Email & Password Form */}
        <LoginForm />

        {/* Links Row */}
        <div className="flex items-center justify-center gap-4 text-[13px] pt-1">
          <Link
            href="/signup"
            className="text-[#6E6ADE] hover:text-[#5B57CB] dark:text-[#8E8BFA] dark:hover:text-[#AAA7FF] hover:underline transition-colors font-normal"
          >
            Sign Up
          </Link>
          <Link
            href="/forgot-password"
            className="text-[#6E6ADE] hover:text-[#5B57CB] dark:text-[#8E8BFA] dark:hover:text-[#AAA7FF] hover:underline transition-colors font-normal"
          >
            Forgot Password
          </Link>
          <a
            href="#contact"
            className="text-[#6E6ADE] hover:text-[#5B57CB] dark:text-[#8E8BFA] dark:hover:text-[#AAA7FF] hover:underline transition-colors font-normal"
          >
            Contact Us
          </a>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-zinc-200/80 dark:border-zinc-800" />
          </div>
          <span className="relative bg-white dark:bg-[#121214] px-3 text-xs text-zinc-400 dark:text-zinc-500 font-normal">
            or
          </span>
        </div>

        {/* OAuth Buttons (Google & GitHub) */}
        <div className="space-y-3">
          <SocialLoginButton label="Log in with Google" />
          <GithubLoginButton label="Log in with GitHub" />
        </div>

        {/* Footer Links */}
        <div className="pt-4 text-center">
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
