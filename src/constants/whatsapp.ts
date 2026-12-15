// Digits only, with country code.
const WHATSAPP_NUMBER = "919943711466";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Pre-filled in the visitor's chat box; they press Send themselves.
export const generalMessage = `Hello HD Nexora Team,

I recently visited your website and am interested in exploring your services.

Could you please share more information about your service offerings, how your process works, and how your team can help my business achieve its digital growth objectives?

I look forward to hearing from you.

Thank you!`;
