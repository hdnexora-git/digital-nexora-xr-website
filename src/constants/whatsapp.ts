import { services } from "./content";

// Digits only, with country code.
const WHATSAPP_NUMBER = "919943711466";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const generalMessage = [
  "Hello HD NEXORA WEBTEC,",
  "",
  "I'd like to know more about your services:",
  ...services.map((service) => `• ${service.title}`),
  "",
  "The service I need:",
  "My name:",
  "Business name:",
].join("\n");
