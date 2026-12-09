
import ReactGA from "react-ga4";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

let initialized = false;

export const initGA = () => {
  if (!GA_ID) {
    console.warn("GA4 Measurement ID is missing");
    return;
  }

  if (initialized) return;

  ReactGA.initialize(GA_ID, {
    gtagOptions: {
      send_page_view: false,
    },
  });

  initialized = true;

  console.log("GA4 initialized successfully");
};

export const AnalyticsTracker = () => {
  const location = useLocation();

  useEffect(() => {
    if (!GA_ID || !initialized) return;

    ReactGA.send({
      hitType: "pageview",
      page: location.pathname + location.search,
      title: document.title,
    });

    console.log("GA4 pageview:", location.pathname);
  }, [location.pathname, location.search]);

  return null;
};
