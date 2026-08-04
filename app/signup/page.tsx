import React from "react";
import { Metadata } from "next";
import { SignUpCard } from "@/components/auth/signup-card";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Sign up | Minimal Auth",
  description: "Create a new account",
};

export default function SignUpPage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#FAFAFA] dark:bg-[#0A0A0C] p-4 sm:p-6 md:p-8 font-sans transition-colors duration-200">
      <Toaster position="top-center" richColors theme="system" />
      <main className="w-full flex items-center justify-center">
        <SignUpCard />
      </main>
    </div>
  );
}
