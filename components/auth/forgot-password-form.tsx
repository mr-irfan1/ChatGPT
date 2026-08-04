"use client";

import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/validations/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit: SubmitHandler<ForgotPasswordInput> = async (data) => {
    try {
      setIsLoading(true);
      const supabase = createClient();
      const origin = typeof window !== "undefined" ? window.location.origin : "";

      const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
        redirectTo: `${origin}/reset-password`,
      });

      if (error) {
        toast.error(error.message || "Failed to send reset link. Please try again.");
      } else {
        setIsSubmitted(true);
        toast.success("Password reset link sent to your email!");
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-4 space-y-3">
        <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-[14px] text-zinc-600 dark:text-zinc-300">
          Check your inbox. We&apos;ve sent a password reset link to your email.
        </p>
        <Button
          type="button"
          variant="outline"
          className="w-full h-12 rounded-2xl text-[14px] font-medium"
          onClick={() => setIsSubmitted(false)}
        >
          Send again
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Email Input */}
      <div className="space-y-1">
        <Input
          type="email"
          placeholder="Email"
          autoComplete="email"
          error={!!errors.email}
          {...register("email")}
          aria-invalid={errors.email ? "true" : "false"}
        />
        {errors.email && (
          <p className="text-xs text-red-500 pl-1.5 pt-0.5">{errors.email.message}</p>
        )}
      </div>

      {/* Primary Reset Button */}
      <Button
        type="submit"
        className="w-full h-12 rounded-2xl bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-100 font-semibold text-[15px] transition-all duration-200 mt-2"
        isLoading={isLoading}
      >
        Send reset link
      </Button>
    </form>
  );
}
