import { services } from "./content";

// Digits only, with country code.
const WHATSAPP_NUMBER = "919943711466";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const serviceMessage = (service: string) =>
  `Hello HD NEXORA WEBTEC,\n\nI'm interested in your *${service}* service for my business. Please share the details and the next steps.\n\nMy name:\nBusiness name:`;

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
