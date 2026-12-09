
import ReactGA from "react-ga4";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();

let initialized = false;

// Initialize Google Analytics 4
export const initGA = (): void => {
  if (!GA_ID) {
    console.warn("GA4: Measurement ID is missing.");
    return;
  }

  if (initialized) return;

  ReactGA.initialize(GA_ID, {
    gtagOptions: {
      send_page_view: false,
    },
  });

  initialized = true;

  console.log("GA4 initialized successfully:", GA_ID);
};

// Track page views whenever the route changes
export const AnalyticsTracker: React.FC = () => {
  const location = useLocation();
  const lastPage = useRef("");

  useEffect(() => {
    if (!initialized || !GA_ID) return;

    const currentPage =
      location.pathname + location.search + location.hash;

    // Prevent duplicate page views in React StrictMode
    if (lastPage.current === currentPage) return;

    lastPage.current = currentPage;

    ReactGA.send({
      hitType: "pageview",
      page: currentPage,
      title: document.title,
    });

    console.log("GA4 Pageview sent:", currentPage);

  }, [location.pathname, location.search, location.hash]);

  return null;
};

type GAParams = Record<
  string,
  string | number | boolean
>;

// General GA4 event tracker
export const trackGAEvent = (
  eventName: string,
  params: GAParams = {}
): void => {
  if (!initialized || !GA_ID) return;

  ReactGA.event(eventName, params);

  console.log("GA4 Event:", eventName, params);
};

// WhatsApp clicks
export const trackWhatsAppClick = (
  location = "unknown"
) => {
  trackGAEvent("click_whatsapp", {
    button_location: location,
  });
};

// Phone clicks
export const trackPhoneClick = (
  location = "unknown"
) => {
  trackGAEvent("click_phone", {
    button_location: location,
  });
};

// Email clicks
export const trackEmailClick = (
  location = "unknown"
) => {
  trackGAEvent("click_email", {
    button_location: location,
  });
};

// Consultation form started
export const trackFormStart = () => {
  trackGAEvent("form_start", {
    form_name: "consultation_form",
  });
};

// Successful form submission
export const trackFormSubmit = () => {
  trackGAEvent("form_submit", {
    form_name: "consultation_form",
  });

  trackGAEvent("generate_lead", {
    currency: "INR",
    form_name: "consultation_form",
  });
};
