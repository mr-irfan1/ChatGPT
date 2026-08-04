"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-2xl bg-[#F5F5F7] px-4 py-3 text-[15px] text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/10 focus-visible:bg-white border border-transparent focus-visible:border-zinc-300/80 transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#1A1A1E] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus-visible:bg-[#121214] dark:focus-visible:border-zinc-700 dark:focus-visible:ring-white/10",
          error && "border-red-500/80 focus-visible:border-red-500 focus-visible:ring-red-500/20 dark:border-red-500/80",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
