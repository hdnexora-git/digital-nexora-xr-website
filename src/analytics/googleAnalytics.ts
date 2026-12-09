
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
