import React from "react";
import { Metadata } from "next";
import { ForgotPasswordCard } from "@/components/auth/forgot-password-card";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Forgot Password | Minimal Auth",
  description: "Reset your account password",
};

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#FAFAFA] dark:bg-[#0A0A0C] p-4 sm:p-6 md:p-8 font-sans transition-colors duration-200">
      <Toaster position="top-center" richColors theme="system" />
      <main className="w-full flex items-center justify-center">
        <ForgotPasswordCard />
      </main>
    </div>
  );
}
