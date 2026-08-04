import React from "react";
import { Metadata } from "next";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatInterface } from "@/components/chat/chat-interface";

export const metadata: Metadata = {
  title: "ChatGPT",
  description: "What can I help with ?",
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white dark:bg-[#0A0A0C]">
      <ChatHeader />
      <main className="flex-1 w-full flex flex-col">
        <ChatInterface />
      </main>
    </div>
  );
}
