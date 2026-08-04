"use client";

import React, { useState } from "react";
import {
  Paperclip,
  Globe,
  Lightbulb,
  Mic,
  Code2,
  FileText,
  GraduationCap,
  Sparkles,
  ArrowUp,
  HelpCircle,
} from "lucide-react";
import { motion } from "framer-motion";

export function ChatInterface() {
  const [prompt, setPrompt] = useState("");
  const [isAttachActive, setIsAttachActive] = useState(false);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isReasonActive, setIsReasonActive] = useState(false);

  const quickPills = [
    { label: "Brainstorm", icon: Lightbulb, color: "text-amber-500" },
    { label: "Code", icon: Code2, color: "text-blue-500" },
    { label: "Summarize text", icon: FileText, color: "text-orange-500" },
    { label: "Get advice", icon: GraduationCap, color: "text-indigo-500" },
    { label: "More", icon: Sparkles, color: "text-zinc-400" },
  ];

  const handlePillClick = (label: string) => {
    if (label === "Brainstorm") setPrompt("Help me brainstorm ideas for ");
    else if (label === "Code") setPrompt("Write code for ");
    else if (label === "Summarize text") setPrompt("Summarize the following text: ");
    else if (label === "Get advice") setPrompt("Give me advice on ");
    else setPrompt("");
  };

  return (
    <div className="relative min-h-[calc(100vh-65px)] w-full flex flex-col justify-between items-center px-4 py-8 bg-white dark:bg-[#0A0A0C] text-zinc-900 dark:text-zinc-100 font-sans">
      <div className="w-full max-w-[720px] my-auto flex flex-col items-center gap-8">
        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-3xl sm:text-[34px] font-normal tracking-tight text-center text-zinc-900 dark:text-zinc-50"
        >
          What can I help with ?
        </motion.h1>

        {/* Prompt Input Box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="w-full bg-white dark:bg-[#141416] rounded-[26px] border border-zinc-200/90 dark:border-zinc-800 shadow-[0_2px_16px_rgba(0,0,0,0.04)] p-4 flex flex-col gap-3 transition-all duration-200 focus-within:border-zinc-300 dark:focus-within:border-zinc-700"
        >
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask anything"
            rows={2}
            className="w-full bg-transparent text-[16px] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none resize-none leading-relaxed px-1 pt-1"
          />

          {/* Action Row inside Prompt Box */}
          <div className="flex items-center justify-between pt-1">
            {/* Left Action Buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setIsAttachActive((prev) => !prev)}
                className={`h-8 px-3 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  isAttachActive
                    ? "bg-zinc-100 border-zinc-300 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                    : "border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                }`}
              >
                <Paperclip className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Attach</span>
              </button>

              <button
                type="button"
                onClick={() => setIsSearchActive((prev) => !prev)}
                className={`h-8 px-3 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  isSearchActive
                    ? "bg-zinc-100 border-zinc-300 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                    : "border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                }`}
              >
                <Globe className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Search</span>
              </button>

              <button
                type="button"
                onClick={() => setIsReasonActive((prev) => !prev)}
                className={`h-8 px-3 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  isReasonActive
                    ? "bg-zinc-100 border-zinc-300 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                    : "border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Reason</span>
              </button>
            </div>

            {/* Right Voice/Send Action Button */}
            <div>
              {prompt.trim().length > 0 ? (
                <button
                  type="button"
                  className="w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center hover:opacity-90 transition-all cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4 stroke-[2.5]" />
                </button>
              ) : (
                <button
                  type="button"
                  className="h-8 px-3.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90 transition-all cursor-pointer"
                >
                  <Mic className="w-3.5 h-3.5 stroke-[2]" />
                  <span>Voice</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Suggestion Pills Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex items-center justify-center gap-2.5 flex-wrap"
        >
          {quickPills.map((pill) => {
            const Icon = pill.icon;
            return (
              <button
                key={pill.label}
                onClick={() => handlePillClick(pill.label)}
                className="h-9 px-4 rounded-full border border-zinc-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#141416] hover:bg-zinc-50 dark:hover:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-300 inline-flex items-center gap-2 transition-all cursor-pointer shadow-2xs"
              >
                <Icon className={`w-3.5 h-3.5 ${pill.color} stroke-[1.75]`} />
                <span>{pill.label}</span>
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Footer & Floating Help Button */}
      <footer className="w-full pt-6 pb-2 text-center relative">
        <p className="text-[12px] text-zinc-400 dark:text-zinc-500 font-normal">
          By messaging ChatGPT, you agree to our{" "}
          <a href="#terms" className="underline hover:text-zinc-600 dark:hover:text-zinc-300">
            Terms
          </a>{" "}
          and have read our{" "}
          <a href="#privacy" className="underline hover:text-zinc-600 dark:hover:text-zinc-300">
            Privacy Policy
          </a>
          .
        </p>

        <button
          className="absolute right-2 bottom-2 w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#141416] flex items-center justify-center text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors shadow-xs"
          aria-label="Help"
        >
          <HelpCircle className="w-4 h-4 stroke-[1.75]" />
        </button>
      </footer>
    </div>
  );
}
