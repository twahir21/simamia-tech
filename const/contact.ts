export const CONTACT_EMAIL = "huduma@simamia.co.tz";
export const PHONE_DISPLAY = "+255 674 291 587";
export const WHATSAPP_HREF = "https://wa.me/255674291587";
export const START_PROJECT_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Mradi mpya")}`;

/** WhatsApp link that opens with a message already written. */
export const whatsappHref = (message: string) => `${WHATSAPP_HREF}?text=${encodeURIComponent(message)}`;
