
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./theme.css";

import {
  initGA,
  AnalyticsTracker,
} from "./analytics/googleAnalytics";

// Initialize GA4 before rendering the application
initGA();

const container = document.getElementById("root");

if (!container) {
  throw new Error("Root element not found");
}

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
      {/* After App, so page views are sent with the new page's title. */}
      <AnalyticsTracker />
    </BrowserRouter>
  </React.StrictMode>
);

// Preserve SSR hydration support
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
