import { createContext, useContext } from "react";

// Optional topic pre-fills the popup's message, e.g. the service a visitor was reading about.
export const ConsultationContext = createContext<(topic?: string) => void>(() => {});

export const useConsultation = () => useContext(ConsultationContext);
