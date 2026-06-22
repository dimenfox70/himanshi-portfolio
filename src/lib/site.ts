export const STUDIO_NAME = "Growth Studio";

// WhatsApp inquiry contact. Display value keeps spaces; the wa.me link must be
// digits only (country code + number, no "+" or spaces).
export const WHATSAPP_NUMBER = "+91 8107334992";
export const WHATSAPP_DIGITS = "918107334992";

const WHATSAPP_GREETING = "Hi Growth Studio, I'd like to discuss a project.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(
  WHATSAPP_GREETING,
)}`;

/** Build a wa.me link with a custom prefilled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/himanshi-shrivastav16/",
  instagram: "https://www.instagram.com/himanshishrivastavofficial/?hl=en",
  github: "https://github.com/dimenfox70",
} as const;

/** Set a real address to enable a direct mailto link; empty falls back to the contact page. */
export const EMAIL = "";
