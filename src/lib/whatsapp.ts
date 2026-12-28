import type { MouseEvent } from "react";

export const CHAT = "https://wa.me/919867394303";

/** Set for the rest of the visit once a name and number have been saved, so nobody is asked twice (lib/whatsapp-gate.ts). */
export const WHATSAPP_GIVEN = "ssi_whatsapp_given";

/** Put on a WhatsApp link that must open straight away: one shown after or instead of another form, or for job seekers. */
export const DIRECT = { "data-wa-direct": "" };

/** Link props for a WhatsApp message that holds what a visitor typed. The text is added only when the link is opened:
    Google Analytics records the address of every outside link clicked, and must not receive a name or phone number. */
export const privateWhatsApp = (text: string) => ({
  ...DIRECT,
  href: CHAT,
  target: "_blank",
  rel: "noopener",
  onClick: (e: MouseEvent) => {
    e.preventDefault();
    window.open(`${CHAT}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  },
});
