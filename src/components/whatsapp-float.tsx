"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { pushWhatsappClick } from "@/utils/dataLayer";

export default function WhatsAppFloat() {
  const phoneNumber = "918459816185"; // your number
  const message =
    "Hi World Blazing Programming Institute, I want details about courses and demo class.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  const handleClick = () => {
    trackEvent({
      event: "whatsapp_click",
      category: "lead",
      label: "floating_whatsapp",
    });
    try {
      pushWhatsappClick({
        clickLocation: "floating_whatsapp",
      });
    } catch (err) {
      console.warn("pushDataLayer failed", err);
    }
  };

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      aria-label="Chat on WhatsApp"
      // Smaller icon-only circle on mobile, lifted above the iOS home bar, so it
      // covers less of the buttons/links underneath it.
      className="fixed right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] sm:bottom-5 sm:right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3 sm:px-4 sm:py-3 text-white shadow-lg hover:scale-105 transition"
      onClick={handleClick}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:block font-medium">
        WhatsApp Us
      </span>
    </Link>
  );
}
