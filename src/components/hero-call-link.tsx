"use client";

import { IconPhoneCall } from "@tabler/icons-react";
import { pushContactClick } from "@/utils/dataLayer";

/** Click-to-call link for the hero. Tiny client island so the rest of the hero stays server-rendered. */
export default function HeroCallLink() {
  return (
    <a
      href="tel:+918459816185"
      onClick={() => {
        try {
          pushContactClick({
            contactMethod: "phone_call",
            clickLocation: "hero",
            phoneNumber: "+918459816185",
          });
        } catch (e) {
          console.warn(e);
        }
      }}
      className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 underline-offset-4 hover:underline dark:text-neutral-300"
    >
      <IconPhoneCall className="h-4 w-4" aria-hidden="true" />
      Call +91 84598 16185
    </a>
  );
}
