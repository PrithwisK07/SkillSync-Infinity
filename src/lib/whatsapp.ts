import type { MouseEvent } from "react";

const CHAT = "https://wa.me/919867394303";

/** Link props for a WhatsApp message that holds what a visitor typed. The text is added only when the link is opened:
    Google Analytics records the address of every outside link clicked, and must not receive a name or phone number. */
export const privateWhatsApp = (text: string) => ({
  href: CHAT,
  target: "_blank",
  rel: "noopener",
  onClick: (e: MouseEvent) => {
    e.preventDefault();
    window.open(`${CHAT}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  },
});
