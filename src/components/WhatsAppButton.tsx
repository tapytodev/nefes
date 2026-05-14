"use client";

import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/data/contact.data";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile yazışmaya başla"
      className="fixed bottom-6 left-6 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
      style={{ boxShadow: "0 6px 24px -8px rgba(37, 211, 102, 0.6)" }}
    >
      <MessageCircle className="h-6 w-6" strokeWidth={1.8} />
    </a>
  );
}
