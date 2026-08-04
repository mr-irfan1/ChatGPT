"use client";

import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signUpSchema, type SignUpInput } from "@/lib/validations/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";

export function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const acceptTerms = watch("acceptTerms");

  const onSubmit: SubmitHandler<SignUpInput> = async (data) => {
    try {
      setIsLoading(true);
      const supabase = createClient();

      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.fullName,
          },
        },
      });

      if (error) {
        toast.error(error.message || "Failed to create account. Please try again.");
      } else {
        if (authData.session) {
          toast.success("Account created successfully!");
          router.push("/dashboard");
          router.refresh();
        } else {
          toast.success("Account created! Please check your email to confirm your account.");
        }
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
      {/* Full Name Input */}
      <div className="space-y-1">
        <Input
          type="text"
          placeholder="Full Name"
          autoComplete="name"
          error={!!errors.fullName}
          {...register("fullName")}
          aria-invalid={errors.fullName ? "true" : "false"}
        />
        {errors.fullName && (
          <p className="text-xs text-red-500 pl-1.5 pt-0.5">{errors.fullName.message}</p>
        )}
      </div>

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

      {/* Password Input */}
      <div className="space-y-1">
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            autoComplete="new-password"
            error={!!errors.password}
            className="pr-11"
            {...register("password")}
            aria-invalid={errors.password ? "true" : "false"}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors p-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-400/20"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff className="h-4.5 w-4.5 stroke-[1.75]" />
            ) : (
              <Eye className="h-4.5 w-4.5 stroke-[1.75]" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs text-red-500 pl-1.5 pt-0.5">{errors.password.message}</p>
        )}
      </div>

      {/* Confirm Password Input */}
      <div className="space-y-1">
        <div className="relative">
          <Input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            autoComplete="new-password"
            error={!!errors.confirmPassword}
            className="pr-11"
            {...register("confirmPassword")}
            aria-invalid={errors.confirmPassword ? "true" : "false"}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors p-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-400/20"
            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
          >
            {showConfirmPassword ? (
              <EyeOff className="h-4.5 w-4.5 stroke-[1.75]" />
            ) : (
              <Eye className="h-4.5 w-4.5 stroke-[1.75]" />
            )}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="text-xs text-red-500 pl-1.5 pt-0.5">{errors.confirmPassword.message}</p>
        )}
      </div>

      {/* Accept Terms Checkbox */}
      <div className="pt-0.5 px-0.5 space-y-1">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="acceptTerms"
            checked={acceptTerms}
            onCheckedChange={(checked) => setValue("acceptTerms", !!checked)}
          />
          <Label htmlFor="acceptTerms" className="text-[12.5px] text-zinc-500 dark:text-zinc-400">
            I agree to the{" "}
            <a href="#terms" className="text-[#6E6ADE] hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#privacy" className="text-[#6E6ADE] hover:underline">
              Privacy Policy
            </a>
          </Label>
        </div>
        {errors.acceptTerms && (
          <p className="text-xs text-red-500 pl-1.5 pt-0.5">{errors.acceptTerms.message}</p>
        )}
      </div>

      {/* Primary Sign Up Button */}
      <Button
        type="submit"
        className="w-full h-12 rounded-2xl bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-100 font-semibold text-[15px] transition-all duration-200 mt-2"
        isLoading={isLoading}
      >
        Sign up
      </Button>
    </form>
  );
}
